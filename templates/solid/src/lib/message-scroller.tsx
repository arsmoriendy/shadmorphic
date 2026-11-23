import {
  Accessor,
  ParentProps,
  createContext,
  createEffect,
  createSignal,
  on,
  onCleanup,
  onMount,
  useContext,
} from "solid-js"

// Default scrollEdgeThreshold. Sub-pixel tolerance so edge detection does not
// flicker across engines that round scrollTop differently.
const DEFAULT_SCROLL_EDGE_THRESHOLD = 8

// Default scrollPreviousItemPeek. Pixels of the previous item kept visible above
// a newly anchored row.
const DEFAULT_SCROLL_PREVIOUS_ITEM_PEEK = 64

// Default scrollMargin for scrollToMessage and programmatic targets.
const DEFAULT_SCROLL_MARGIN = 0

// Two fractional scrollTop values within this range are treated as equal, to
// absorb zoom and HiDPI rounding drift.
const SCROLL_POSITION_EPSILON = 0.5

// How long (ms) data-autoscrolling stays set during a programmatic smooth scroll
// before clearing.
const AUTOSCROLLING_CLEAR_DELAY = 180

// Viewport keys that count as deliberate scroll intent and release follow-bottom.
const USER_SCROLL_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
  " ", // Space key.
])

// Internal scroll mode. Derived from intent and commands; decides how the
// viewport reacts to content and resize.
type MessageScrollerMode =
  | "following-bottom"
  | "free-scrolling"
  | "anchored-to-message"
  | "settling-jump"

// Where a saved transcript opens on the first non-empty render.
type MessageScrollerDefaultScrollPosition = "start" | "end" | "last-anchor"

// Which transcript edge MessageScrollerButton scrolls toward.
type MessageScrollerButtonDirection = "start" | "end"

// Viewport alignment for scrollToMessage and programmatic jumps.
type MessageScrollerScrollAlign = "start" | "center" | "end" | "nearest"

// Options for scrollToMessage, scrollToEnd, and scrollToStart.
type MessageScrollerScrollOptions = {
  align?: MessageScrollerScrollAlign
  behavior?: ScrollBehavior
  scrollMargin?: number
}

// Scroll snapshot from useMessageScrollerScrollable: which edges the viewport can
// still scroll toward.
type MessageScrollerScrollable = {
  start: boolean
  end: boolean
}

// Visibility snapshot from useMessageScrollerVisibility.
type MessageScrollerVisibilityState = {
  currentAnchorId: string | null
  visibleMessageIds: string[]
}

// Headless provider for a chat transcript scroller. Owns scroll behavior and
// state; renders no DOM.
type MessageScrollerProviderProps = ParentProps<{
  autoScroll?: boolean
  defaultScrollPosition?: MessageScrollerDefaultScrollPosition
  scrollEdgeThreshold?: number
  scrollPreviousItemPeek?: number
  scrollMargin?: number
}>

// Registers (or, with removedElement, unregisters) a MessageScrollerItem node by
// messageId.
type MessageScrollerRegisterMessage = (
  messageId: string,
  element: HTMLElement | null,
  removedElement?: HTMLElement | null
) => void

type MessageScrollerCommands = {
  scrollToEnd: (options?: MessageScrollerScrollOptions) => boolean
  scrollToMessage: (
    messageId: string,
    options?: MessageScrollerScrollOptions
  ) => boolean
  scrollToStart: (options?: MessageScrollerScrollOptions) => boolean
}

type MutableRef<T> = { current: T }

// Internal context wiring the parts together. Not part of the public API.
type MessageScrollerContextValue = {
  autoscrolling: Accessor<boolean>
  handleContentChange: () => void
  handleResize: () => void
  pendingDefaultScroll: Accessor<boolean>
  preserveScrollOnPrependRef: MutableRef<boolean>
  scrollable: Accessor<MessageScrollerScrollable>
  scrollToEnd: (options?: MessageScrollerScrollOptions) => boolean
  scrollToMessage: (
    messageId: string,
    options?: MessageScrollerScrollOptions
  ) => boolean
  scrollToStart: (options?: MessageScrollerScrollOptions) => boolean
  setContentElement: (element: HTMLDivElement | null) => void
  setRootElement: (element: HTMLDivElement | null) => void
  setSpacerElement: (element: HTMLDivElement | null) => void
  setViewportElement: (element: HTMLDivElement | null) => void
  subscribeVisibility: () => () => void
  syncAfterScroll: () => void
  userScrollIntent: () => void
  viewportRef: MutableRef<HTMLDivElement | null>
  visibility: Accessor<MessageScrollerVisibilityState>
}

type MessageScrollerRefs = {
  autoScrollRef: MutableRef<boolean>
  autoscrollingRef: MutableRef<boolean>
  autoscrollingTimeoutRef: MutableRef<number | null>
  contentRef: MutableRef<HTMLDivElement | null>
  defaultScrollPositionAppliedRef: MutableRef<boolean>
  firstItemRef: MutableRef<HTMLElement | null>
  handledScrollAnchorsRef: MutableRef<WeakSet<HTMLElement>>
  itemCountRef: MutableRef<number>
  lastScrollTopRef: MutableRef<number>
  messageElementsRef: MutableRef<Map<string, HTMLElement>>
  modeRef: MutableRef<MessageScrollerMode>
  pendingScrollFrameRef: MutableRef<number | null>
  pendingScrollToMessageRef: MutableRef<{
    messageId: string
    options?: MessageScrollerScrollOptions
  } | null>
  prependRestoreRef: MutableRef<{
    element: HTMLElement
    viewportTop: number
  } | null>
  preserveScrollOnPrependRef: MutableRef<boolean>
  rootRef: MutableRef<HTMLDivElement | null>
  scrollEdgeThresholdRef: MutableRef<number>
  scrollMarginRef: MutableRef<number>
  scrollPreviousItemPeekRef: MutableRef<number>
  spacerGapRef: MutableRef<number>
  spacerHeightRef: MutableRef<number>
  spacerRef: MutableRef<HTMLDivElement | null>
  stateFrameRef: MutableRef<number | null>
  streamingTurnRef: MutableRef<HTMLElement | null>
  viewportRef: MutableRef<HTMLDivElement | null>
  visibilityFrameRef: MutableRef<number | null>
  visibilityObserverRef: MutableRef<IntersectionObserver | null>
  visibleMessageIdsRef: MutableRef<Set<string>>
}

// Initial MessageScrollerScrollable before measurement.
const EMPTY_MESSAGE_SCROLLER_SCROLLABLE: MessageScrollerScrollable = {
  start: false,
  end: false,
}

// Shared empty array so empty visibility snapshots stay referentially stable.
const EMPTY_VISIBLE_MESSAGE_IDS: string[] = []

// Initial MessageScrollerVisibilityState. Nothing tracked, no current anchor.
const EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE: MessageScrollerVisibilityState =
  {
    currentAnchorId: null,
    visibleMessageIds: EMPTY_VISIBLE_MESSAGE_IDS,
  }

function areScrollStatesEqual(
  current: MessageScrollerScrollable,
  next: MessageScrollerScrollable
) {
  return current.start === next.start && current.end === next.end
}

function areVisibilityStatesEqual(
  current: MessageScrollerVisibilityState,
  next: MessageScrollerVisibilityState
) {
  if (current.currentAnchorId !== next.currentAnchorId) {
    return false
  }

  if (current.visibleMessageIds.length !== next.visibleMessageIds.length) {
    return false
  }

  return current.visibleMessageIds.every(
    (messageId, index) => messageId === next.visibleMessageIds[index]
  )
}

function getMessageScrollerScrollable({
  content,
  scrollEdgeThreshold,
  spacer,
  viewport,
}: {
  content: HTMLElement | null
  scrollEdgeThreshold: number
  spacer: HTMLElement | null
  viewport: HTMLElement | null
}): MessageScrollerScrollable {
  if (!viewport || !content) {
    return EMPTY_MESSAGE_SCROLLER_SCROLLABLE
  }

  const contentBottom = getContentBottom({ content, spacer, viewport })

  return {
    start: viewport.scrollTop > scrollEdgeThreshold,
    end:
      contentBottom - viewport.scrollTop - viewport.clientHeight >
      scrollEdgeThreshold,
  }
}

function getMessageScrollerVisibilityState({
  content,
  scrollMargin,
  scrollPreviousItemPeek,
  spacer,
  viewport,
  visibleMessageIds,
}: {
  content: HTMLElement | null
  scrollMargin: number
  scrollPreviousItemPeek: number
  spacer: HTMLElement | null
  viewport: HTMLElement | null
  visibleMessageIds: Set<string>
}): MessageScrollerVisibilityState {
  if (!content || !viewport) {
    return EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE
  }

  const viewportRect = viewport.getBoundingClientRect()
  // The reading line sits scrollPreviousItemPeek below scrollMargin: anchored
  // turns land there with the previous turn peeking above. A row only peeking
  // in that band has not been read down to yet, so it counts as neither
  // visible nor current.
  const lineTop = viewportRect.top + scrollMargin + scrollPreviousItemPeek
  const trackByLayout = typeof IntersectionObserver === "undefined"

  const visible: string[] = []
  let currentAnchorId: string | null = null

  // Walk rows in document order so visible ids come out top-to-bottom.
  for (const item of getMessageScrollerItems(content, spacer)) {
    const messageId = item.dataset.messageId

    if (!messageId) {
      continue
    }

    const isAnchor = item.dataset.scrollAnchor === "true"
    // Anchors need a rect to place the current line; non-anchors lean on the
    // observer set (or a rect in the no-observer fallback).
    const rect = isAnchor || trackByLayout ? item.getBoundingClientRect() : null

    const isVisible =
      trackByLayout && rect
        ? rect.bottom > lineTop && rect.top < viewportRect.bottom
        : visibleMessageIds.has(messageId)

    if (isVisible) {
      visible.push(messageId)
    }

    // Current is the last anchor to have reached the reading line: the turn you
    // scrolled to wins over newer turns lower down, the previous turn peeking
    // above the line has been passed, and it stays current even after its
    // header scrolls above the viewport.
    if (isAnchor && rect && rect.top <= lineTop + SCROLL_POSITION_EPSILON) {
      currentAnchorId = messageId
    }
  }

  if (visible.length === 0 && currentAnchorId === null) {
    return EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE
  }

  return {
    currentAnchorId,
    visibleMessageIds: visible,
  }
}

function getMessageScrollerItems(
  content: HTMLElement,
  spacer: HTMLElement | null
) {
  return Array.from(content.children).filter(
    (child): child is HTMLElement =>
      child instanceof HTMLElement && child !== spacer
  )
}

function getNewScrollAnchor(items: HTMLElement[], previousItemCount: number) {
  for (let index = previousItemCount; index < items.length; index++) {
    const item = items[index]

    if (item?.dataset.scrollAnchor === "true") {
      return item
    }
  }

  return null
}

function getUnanchoredScrollAnchor(
  items: HTMLElement[],
  handledAnchors: { has(element: HTMLElement): boolean }
) {
  for (const item of items) {
    if (item.dataset.scrollAnchor === "true" && !handledAnchors.has(item)) {
      return item
    }
  }

  return null
}

function hasMultipleNewScrollAnchors(
  items: HTMLElement[],
  previousItemCount: number
) {
  let count = 0

  for (let index = previousItemCount; index < items.length; index++) {
    const item = items[index]

    if (item?.dataset.scrollAnchor !== "true") {
      continue
    }

    count += 1

    if (count > 1) {
      return true
    }
  }

  return false
}

function getLastScrollAnchor(items: HTMLElement[]) {
  for (let index = items.length - 1; index >= 0; index--) {
    const item = items[index]

    if (item?.dataset.scrollAnchor === "true") {
      return item
    }
  }

  return null
}

function getFirstVisibleMessageItem({
  content,
  spacer,
  viewport,
}: {
  content: HTMLElement
  spacer: HTMLElement | null
  viewport: HTMLElement
}) {
  const viewportRect = viewport.getBoundingClientRect()

  for (const item of getMessageScrollerItems(content, spacer)) {
    if (!item.dataset.messageId) {
      continue
    }

    const rect = item.getBoundingClientRect()

    if (rect.bottom > viewportRect.top && rect.top < viewportRect.bottom) {
      return item
    }
  }

  return null
}

function getElementScrollTop({
  align,
  element,
  scrollMargin,
  spacer,
  viewport,
}: {
  align: MessageScrollerScrollAlign
  element: HTMLElement
  scrollMargin: number
  spacer: HTMLElement | null
  viewport: HTMLElement
}) {
  const elementTop = getElementTop(element, viewport)
  const elementHeight = element.getBoundingClientRect().height
  const contentPadding = getContentBlockPadding(spacer)

  if (align === "center") {
    const insetHeight = Math.max(
      0,
      viewport.clientHeight - contentPadding.start - contentPadding.end
    )

    return (
      elementTop -
      contentPadding.start -
      (insetHeight - elementHeight) / 2 -
      scrollMargin
    )
  }

  if (align === "end") {
    return (
      elementTop -
      viewport.clientHeight +
      elementHeight +
      contentPadding.end +
      scrollMargin
    )
  }

  if (align === "nearest") {
    const elementBottom = elementTop + elementHeight
    const viewportTop = viewport.scrollTop + contentPadding.start
    const viewportBottom =
      viewport.scrollTop + viewport.clientHeight - contentPadding.end

    if (elementTop >= viewportTop && elementBottom <= viewportBottom) {
      return viewport.scrollTop
    }

    if (elementTop < viewportTop) {
      return elementTop - contentPadding.start - scrollMargin
    }

    return (
      elementBottom - viewport.clientHeight + contentPadding.end + scrollMargin
    )
  }

  return elementTop - contentPadding.start - scrollMargin
}

function getElementTop(element: HTMLElement, viewport: HTMLElement) {
  const elementRect = element.getBoundingClientRect()
  const viewportRect = viewport.getBoundingClientRect()

  return elementRect.top - viewportRect.top + viewport.scrollTop
}

function getElementViewportTop(element: HTMLElement, viewport: HTMLElement) {
  return (
    element.getBoundingClientRect().top - viewport.getBoundingClientRect().top
  )
}

function getTailSpacerHeight({
  content,
  scrollTop,
  spacer,
  viewport,
}: {
  content: HTMLElement
  scrollTop: number
  spacer: HTMLElement | null
  viewport: HTMLElement
}) {
  const contentBottom = getContentBottom({ content, spacer, viewport })

  return scrollTop + viewport.clientHeight - contentBottom
}

function getContentBottom({
  content,
  spacer,
  viewport,
}: {
  content: HTMLElement
  spacer: HTMLElement | null
  viewport: HTMLElement
}) {
  const items = getMessageScrollerItems(content, spacer)
  const padding = getBlockPadding(content)
  const viewportRect = viewport.getBoundingClientRect()
  const scrollTop = viewport.scrollTop
  let contentBottom = padding.start + padding.end

  for (const item of items) {
    const rect = item.getBoundingClientRect()

    contentBottom = Math.max(
      contentBottom,
      rect.bottom - viewportRect.top + scrollTop + padding.end
    )
  }

  return contentBottom
}

function getMaxScrollTop(viewport: HTMLElement) {
  return Math.max(0, viewport.scrollHeight - viewport.clientHeight)
}

function getBlockPadding(element: HTMLElement) {
  const style = window.getComputedStyle(element)

  return {
    end: readCssPixel(style.paddingBlockEnd || style.paddingBottom),
    start: readCssPixel(style.paddingBlockStart || style.paddingTop),
  }
}

function getContentBlockPadding(spacer: HTMLElement | null) {
  const content = spacer?.parentElement

  if (!content) {
    return {
      end: 0,
      start: 0,
    }
  }

  return getBlockPadding(content)
}

function getFlexGap(element: HTMLElement | null) {
  if (!element) {
    return 0
  }

  const style = window.getComputedStyle(element)
  const gap = style.rowGap === "normal" ? style.gap : style.rowGap

  return readCssPixel(gap)
}

function readCssPixel(value: string | undefined) {
  if (!value) {
    return 0
  }

  const number = Number.parseFloat(value)

  return Number.isFinite(number) ? number : 0
}

function createMessageScrollerRefs({
  autoScroll,
  scrollEdgeThreshold,
  scrollMargin,
  scrollPreviousItemPeek,
}: {
  autoScroll: boolean
  scrollEdgeThreshold: number
  scrollMargin: number
  scrollPreviousItemPeek: number
}): MessageScrollerRefs {
  return {
    autoScrollRef: { current: autoScroll },
    autoscrollingRef: { current: false },
    autoscrollingTimeoutRef: { current: null },
    contentRef: { current: null },
    defaultScrollPositionAppliedRef: { current: false },
    firstItemRef: { current: null },
    handledScrollAnchorsRef: { current: new WeakSet<HTMLElement>() },
    itemCountRef: { current: 0 },
    lastScrollTopRef: { current: 0 },
    messageElementsRef: { current: new Map<string, HTMLElement>() },
    modeRef: {
      current: autoScroll ? "following-bottom" : "free-scrolling",
    },
    pendingScrollFrameRef: { current: null },
    pendingScrollToMessageRef: { current: null },
    prependRestoreRef: { current: null },
    preserveScrollOnPrependRef: { current: true },
    rootRef: { current: null },
    scrollEdgeThresholdRef: { current: scrollEdgeThreshold },
    scrollMarginRef: { current: scrollMargin },
    scrollPreviousItemPeekRef: { current: scrollPreviousItemPeek },
    spacerGapRef: { current: 0 },
    spacerHeightRef: { current: 0 },
    spacerRef: { current: null },
    stateFrameRef: { current: null },
    streamingTurnRef: { current: null },
    viewportRef: { current: null },
    visibilityFrameRef: { current: null },
    visibilityObserverRef: { current: null },
    visibleMessageIdsRef: { current: new Set<string>() },
  }
}

// Imperative scroll primitives, split from the controller so the move mechanics
// live apart from the policy that decides when to run them. Each command resolves
// a target scrollTop and returns false when the viewport is not mounted yet.
function createMessageScrollerCommands({
  refs,
  commitScrollState,
  scheduleStateCommit,
  scheduleVisibilitySync,
  setAutoScrolling,
  markDefaultScrollPositionApplied,
}: {
  refs: MessageScrollerRefs
  commitScrollState: () => void
  scheduleStateCommit: () => void
  scheduleVisibilitySync: () => void
  setAutoScrolling: (autoscrolling: boolean) => void
  markDefaultScrollPositionApplied: () => void
}) {
  function setTailSpacerHeight(height: number) {
    const spacer = refs.spacerRef.current

    if (!spacer) {
      return
    }

    const nextHeight = Math.max(0, Math.ceil(height))

    if (refs.spacerHeightRef.current === nextHeight) {
      return
    }

    refs.spacerHeightRef.current = nextHeight
    // The spacer ref can be assigned before the node is inserted, so measure the
    // flex gap lazily from the live parent.
    refs.spacerGapRef.current = getFlexGap(spacer.parentElement)
    spacer.hidden = nextHeight === 0
    spacer.style.height = `${nextHeight}px`
    spacer.style.marginTop =
      nextHeight > 0 ? `${-refs.spacerGapRef.current}px` : ""
  }

  function scrollToPosition(
    scrollTop: number,
    {
      behavior = "auto",
      autoscrolling = false,
    }: {
      behavior?: ScrollBehavior
      autoscrolling?: boolean
    } = {}
  ) {
    const viewport = refs.viewportRef.current

    if (!viewport) {
      return
    }

    const nextScrollTop = Math.max(0, scrollTop)

    if (
      Math.abs(viewport.scrollTop - nextScrollTop) <= SCROLL_POSITION_EPSILON
    ) {
      viewport.scrollTop = nextScrollTop
      commitScrollState()
      return
    }

    if (autoscrolling) {
      setAutoScrolling(true)
    }

    viewport.scrollTo({
      top: nextScrollTop,
      behavior,
    })
    scheduleStateCommit()
  }

  function scrollToStart({
    behavior = "auto",
  }: MessageScrollerScrollOptions = {}) {
    if (!refs.viewportRef.current) {
      return false
    }

    setTailSpacerHeight(0)
    refs.streamingTurnRef.current = null
    refs.modeRef.current = "free-scrolling"
    scrollToPosition(0, { behavior })
    scheduleVisibilitySync()

    return true
  }

  function scrollToEnd({
    behavior = "auto",
  }: MessageScrollerScrollOptions = {}) {
    const viewport = refs.viewportRef.current

    if (!viewport) {
      return false
    }

    setTailSpacerHeight(0)
    refs.streamingTurnRef.current = null
    refs.modeRef.current = refs.autoScrollRef.current
      ? "following-bottom"
      : "free-scrolling"
    scrollToPosition(getMaxScrollTop(viewport), {
      autoscrolling: true,
      behavior,
    })
    scheduleVisibilitySync()

    return true
  }

  function scrollToElement(
    element: HTMLElement,
    {
      align = "start",
      behavior = "auto",
      scrollMargin = refs.scrollMarginRef.current,
    }: MessageScrollerScrollOptions = {},
    { keepPreviousPeek = false }: { keepPreviousPeek?: boolean } = {}
  ) {
    const content = refs.contentRef.current
    const viewport = refs.viewportRef.current

    if (!content || !viewport || !content.contains(element)) {
      return false
    }

    const scrollTop = getElementScrollTop({
      align,
      element,
      scrollMargin: keepPreviousPeek
        ? scrollMargin + refs.scrollPreviousItemPeekRef.current
        : scrollMargin,
      spacer: refs.spacerRef.current,
      viewport,
    })

    const nextSpacerHeight = getTailSpacerHeight({
      content,
      scrollTop,
      spacer: refs.spacerRef.current,
      viewport,
    })

    setTailSpacerHeight(nextSpacerHeight)
    // Seed the prepend anchor with the jump target so a prepend that lands
    // before this scroll settles still preserves the jumped-to row; once it
    // settles, syncAfterScroll's capturePrependAnchor re-captures it from the
    // first visible row.
    refs.prependRestoreRef.current = {
      element,
      viewportTop: getElementViewportTop(element, viewport),
    }

    refs.modeRef.current = keepPreviousPeek
      ? "anchored-to-message"
      : "settling-jump"
    refs.streamingTurnRef.current = keepPreviousPeek ? element : null

    scrollToPosition(scrollTop, { behavior })
    scheduleVisibilitySync()

    return true
  }

  function reanchorToAnchoredMessage() {
    const element = refs.streamingTurnRef.current

    if (
      !element ||
      !element.isConnected ||
      refs.modeRef.current !== "anchored-to-message"
    ) {
      return false
    }

    // Re-run the placement so the tail spacer is recomputed for the new content
    // height and the turn is held at the reading line.
    return scrollToElement(
      element,
      { align: "start" },
      { keepPreviousPeek: true }
    )
  }

  // The target row may not be mounted yet (e.g. an async-loaded transcript).
  // When it is missing the request is queued and flushed later — on
  // registerMessage for that id, or on the next content change. An explicit
  // jump also marks the mount default as applied, so defaultScrollPosition does
  // not override it.
  function scrollToMessage(
    messageId: string,
    options?: MessageScrollerScrollOptions
  ) {
    const element = refs.messageElementsRef.current.get(messageId)

    if (!element) {
      if (refs.itemCountRef.current === 0) {
        refs.pendingScrollToMessageRef.current = {
          messageId,
          options,
        }
        markDefaultScrollPositionApplied()

        return true
      }

      return false
    }

    markDefaultScrollPositionApplied()

    if (scrollToElement(element, options)) {
      refs.pendingScrollToMessageRef.current = null
      return true
    }

    refs.pendingScrollToMessageRef.current = {
      messageId,
      options,
    }

    return true
  }

  function flushPendingScrollToMessage() {
    const pending = refs.pendingScrollToMessageRef.current

    if (!pending) {
      return false
    }

    const element = refs.messageElementsRef.current.get(pending.messageId)

    if (!element) {
      return false
    }

    const handled = scrollToElement(element, pending.options)

    if (!handled) {
      return false
    }

    refs.pendingScrollToMessageRef.current = null
    markDefaultScrollPositionApplied()

    return true
  }

  return {
    flushPendingScrollToMessage,
    reanchorToAnchoredMessage,
    scrollToElement,
    scrollToEnd,
    scrollToMessage,
    scrollToStart,
    setTailSpacerHeight,
  }
}

// Orchestrator. Decides when to scroll and delegates the moves to the commands;
// state and visibility commits are coalesced on a requestAnimationFrame and torn
// down on cleanup.
function createMessageScrollerController(
  config: MessageScrollerProviderProps
) {
  const refs = createMessageScrollerRefs({
    autoScroll: config.autoScroll ?? false,
    scrollEdgeThreshold:
      config.scrollEdgeThreshold ?? DEFAULT_SCROLL_EDGE_THRESHOLD,
    scrollMargin: config.scrollMargin ?? DEFAULT_SCROLL_MARGIN,
    scrollPreviousItemPeek:
      config.scrollPreviousItemPeek ?? DEFAULT_SCROLL_PREVIOUS_ITEM_PEEK,
  })

  const [scrollable, setScrollable] = createSignal<MessageScrollerScrollable>(
    EMPTY_MESSAGE_SCROLLER_SCROLLABLE,
    { equals: areScrollStatesEqual }
  )
  const [pendingDefaultScroll, setPendingDefaultScroll] = createSignal(
    (config.defaultScrollPosition ?? "end") === "end" ||
      (config.defaultScrollPosition ?? "end") === "last-anchor"
  )
  const [autoscrolling, setAutoscrolling] = createSignal(false)
  const [visibility, setVisibility] =
    createSignal<MessageScrollerVisibilityState>(
      EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE,
      { equals: areVisibilityStatesEqual }
    )

  let defaultScrollPosition: MessageScrollerDefaultScrollPosition =
    config.defaultScrollPosition ?? "end"
  let visibilityListeners = 0

  function markDefaultScrollPositionApplied() {
    refs.defaultScrollPositionAppliedRef.current = true
    setPendingDefaultScroll(false)
  }

  function reconcileFollowMode(state: MessageScrollerScrollable) {
    const scrollTop = refs.viewportRef.current?.scrollTop ?? 0
    // Content growing past the live edge also reads as "not at the end", but
    // only a scrollbar drag moves scrollTop up. Growth must not release
    // follow-output: the resize handler is coalesced onto a frame, so a state
    // commit can observe the grown content before follow catches up.
    const scrolledUp =
      scrollTop < refs.lastScrollTopRef.current - SCROLL_POSITION_EPSILON

    refs.lastScrollTopRef.current = scrollTop

    if (
      refs.autoScrollRef.current &&
      !state.end &&
      refs.spacerHeightRef.current === 0 &&
      refs.modeRef.current !== "settling-jump" &&
      refs.modeRef.current !== "anchored-to-message"
    ) {
      refs.modeRef.current = "following-bottom"
    } else if (
      refs.modeRef.current === "following-bottom" &&
      state.end &&
      scrolledUp &&
      !refs.autoscrollingRef.current
    ) {
      refs.modeRef.current = "free-scrolling"
    }
  }

  function commitScrollState() {
    const nextState = getMessageScrollerScrollable({
      content: refs.contentRef.current,
      scrollEdgeThreshold: refs.scrollEdgeThresholdRef.current,
      spacer: refs.spacerRef.current,
      viewport: refs.viewportRef.current,
    })

    reconcileFollowMode(nextState)

    // While follow-output is engaged the scroller is already closing any gap a
    // streamed chunk just opened, so publishing it as scrollable toward the end
    // would strobe the scroll button once per chunk. Reconcile runs on the raw
    // geometry first, so a commit that releases follow still publishes the gap
    // it released over.
    setScrollable(
      refs.modeRef.current === "following-bottom"
        ? { ...nextState, end: false }
        : nextState
    )
  }

  function scheduleStateCommit() {
    if (refs.stateFrameRef.current !== null) {
      return
    }

    refs.stateFrameRef.current = window.requestAnimationFrame(() => {
      refs.stateFrameRef.current = null
      commitScrollState()
    })
  }

  function scheduleVisibilitySync() {
    if (visibilityListeners === 0) {
      return
    }

    if (refs.visibilityFrameRef.current !== null) {
      return
    }

    refs.visibilityFrameRef.current = window.requestAnimationFrame(() => {
      refs.visibilityFrameRef.current = null

      // A frame can outlive the last unsubscribe. Recomputing here would
      // overwrite the EMPTY snapshot that teardown just wrote, leaving a stale
      // value for the next subscriber to read.
      if (visibilityListeners === 0) {
        return
      }

      setVisibility(
        getMessageScrollerVisibilityState({
          content: refs.contentRef.current,
          scrollMargin: refs.scrollMarginRef.current,
          scrollPreviousItemPeek: refs.scrollPreviousItemPeekRef.current,
          spacer: refs.spacerRef.current,
          viewport: refs.viewportRef.current,
          visibleMessageIds: refs.visibleMessageIdsRef.current,
        })
      )
    })
  }

  function setAutoScrolling(value: boolean) {
    if (refs.autoscrollingTimeoutRef.current !== null) {
      window.clearTimeout(refs.autoscrollingTimeoutRef.current)
      refs.autoscrollingTimeoutRef.current = null
    }

    if (refs.autoscrollingRef.current !== value) {
      refs.autoscrollingRef.current = value
      setAutoscrolling(value)
      commitScrollState()
    }

    if (value) {
      refs.autoscrollingTimeoutRef.current = window.setTimeout(() => {
        refs.autoscrollingTimeoutRef.current = null
        refs.autoscrollingRef.current = false
        setAutoscrolling(false)
        commitScrollState()
      }, AUTOSCROLLING_CLEAR_DELAY)
    }
  }

  const commands = createMessageScrollerCommands({
    refs,
    commitScrollState,
    scheduleStateCommit,
    scheduleVisibilitySync,
    setAutoScrolling,
    markDefaultScrollPositionApplied,
  })

  const {
    flushPendingScrollToMessage,
    reanchorToAnchoredMessage,
    scrollToElement,
    scrollToEnd,
    scrollToMessage,
    scrollToStart,
    setTailSpacerHeight,
  } = commands

  function restorePrependedAnchor() {
    const anchor = refs.prependRestoreRef.current
    const viewport = refs.viewportRef.current

    if (!anchor || !viewport || !anchor.element.isConnected) {
      return false
    }

    // Compare the anchor relative to the viewport, not to the content. Native
    // scroll anchoring leaves the viewport-relative position unchanged, so this
    // is a no-op where the browser already handled the prepend and only corrects
    // the scroll where it did not (e.g. Safari) — without trusting a capability
    // flag, which some engines report incorrectly.
    const nextViewportTop = getElementViewportTop(anchor.element, viewport)
    const delta = nextViewportTop - anchor.viewportTop

    if (Math.abs(delta) <= SCROLL_POSITION_EPSILON) {
      return false
    }

    viewport.scrollTop += delta
    anchor.viewportTop = getElementViewportTop(anchor.element, viewport)
    scheduleStateCommit()
    scheduleVisibilitySync()

    return true
  }

  function capturePrependAnchor() {
    const content = refs.contentRef.current
    const viewport = refs.viewportRef.current

    if (!content || !viewport) {
      refs.prependRestoreRef.current = null
      return
    }

    const anchor = getFirstVisibleMessageItem({
      content,
      spacer: refs.spacerRef.current,
      viewport,
    })

    refs.prependRestoreRef.current = anchor
      ? {
          element: anchor,
          viewportTop: getElementViewportTop(anchor, viewport),
        }
      : null
  }

  function schedulePendingScrollToMessageFlush() {
    if (refs.pendingScrollFrameRef.current !== null) {
      return
    }

    refs.pendingScrollFrameRef.current = window.requestAnimationFrame(() => {
      refs.pendingScrollFrameRef.current = null

      if (flushPendingScrollToMessage()) {
        capturePrependAnchor()
      }
    })
  }

  function applyDefaultScrollPosition() {
    if (
      refs.defaultScrollPositionAppliedRef.current ||
      refs.itemCountRef.current === 0
    ) {
      return false
    }

    let handled = false

    if (defaultScrollPosition === "last-anchor") {
      const content = refs.contentRef.current
      const viewport = refs.viewportRef.current
      const anchor =
        content && viewport
          ? getLastScrollAnchor(
              getMessageScrollerItems(content, refs.spacerRef.current)
            )
          : null

      if (!content || !viewport || !anchor) {
        handled = scrollToEnd({ behavior: "auto" })
      } else {
        const anchorTop = getElementTop(anchor, viewport)
        const contentBottom = getContentBottom({
          content,
          spacer: refs.spacerRef.current,
          viewport,
        })
        // A short last turn already fits below the anchor, so opening at the end
        // shows the whole turn without leaving a blank gap beneath it.
        const lastTurnFits = contentBottom - anchorTop <= viewport.clientHeight

        handled = lastTurnFits
          ? scrollToEnd({ behavior: "auto" })
          : scrollToElement(
              anchor,
              { align: "start" },
              { keepPreviousPeek: true }
            )
      }
    } else {
      handled =
        defaultScrollPosition === "end"
          ? scrollToEnd({ behavior: "auto" })
          : scrollToStart({ behavior: "auto" })
    }

    if (!handled) {
      return false
    }

    markDefaultScrollPositionApplied()

    return true
  }

  function handleContentChange() {
    const content = refs.contentRef.current

    if (!content) {
      return
    }

    const items = getMessageScrollerItems(content, refs.spacerRef.current)
    const previousItemCount = refs.itemCountRef.current
    const previousFirstItem = refs.firstItemRef.current

    refs.itemCountRef.current = items.length
    refs.firstItemRef.current = items[0] ?? null

    // An empty transcript has no opening position to wait for; show the frame
    // instead of holding it hidden until rows arrive.
    if (
      items.length === 0 &&
      !refs.defaultScrollPositionAppliedRef.current
    ) {
      setPendingDefaultScroll(false)
    }

    // Reconcile the scroll position with the new content. Every path re-captures
    // the prepend anchor afterward, so each branch just returns.
    //
    // Branch order is load-bearing: first-content, prepended, appended, updated.
    const reconcileScrollPosition = () => {
      if (flushPendingScrollToMessage()) {
        return
      }

      if (previousItemCount === 0) {
        if (applyDefaultScrollPosition()) {
          return
        }

        if (
          items.length > 0 &&
          refs.autoScrollRef.current &&
          !refs.defaultScrollPositionAppliedRef.current &&
          scrollToEnd({ behavior: "auto" })
        ) {
          return
        }

        commitScrollState()
        scheduleVisibilitySync()
        return
      }

      const previousFirstItemIndex = previousFirstItem
        ? items.indexOf(previousFirstItem)
        : -1
      const didPrepend =
        refs.preserveScrollOnPrependRef.current && previousFirstItemIndex > 0

      if (didPrepend) {
        // Prepended rows are not new appends. Restore the prior scroll position.
        // The restore is a no-op where native scroll anchoring already did it.
        restorePrependedAnchor()
        return
      }

      if (items.length > previousItemCount) {
        const anchor = getNewScrollAnchor(items, previousItemCount)

        if (anchor) {
          // While the reader is following the live end, a batch of several
          // anchored turns arriving at once should keep following the end — not
          // yank back to anchor the first turn of the batch. A single new anchor
          // still moves to the top as usual.
          if (
            refs.autoScrollRef.current &&
            refs.modeRef.current === "following-bottom" &&
            hasMultipleNewScrollAnchors(items, previousItemCount)
          ) {
            scrollToEnd({ behavior: "auto" })
            return
          }

          scrollToElement(
            anchor,
            { align: "start" },
            { keepPreviousPeek: true }
          )
          refs.handledScrollAnchorsRef.current.add(anchor)
          return
        }
      }

      if (items.length === previousItemCount) {
        const anchor = getUnanchoredScrollAnchor(
          items,
          refs.handledScrollAnchorsRef.current
        )

        if (anchor) {
          scrollToElement(
            anchor,
            { align: "start" },
            { keepPreviousPeek: true }
          )
          refs.handledScrollAnchorsRef.current.add(anchor)
          return
        }
      }

      // Appends with no new anchor (and content-only updates) fall through here:
      // keep following the end if we still are, otherwise just recommit state.
      if (
        refs.modeRef.current === "following-bottom" &&
        refs.autoScrollRef.current
      ) {
        scrollToEnd({ behavior: "auto" })
      } else {
        commitScrollState()
        scheduleVisibilitySync()
      }
    }

    reconcileScrollPosition()
    capturePrependAnchor()
  }

  // A manual scroll during an anchored streaming turn releases the anchor and
  // strands the reserved tail spacer. Drain it: as the reply grows (resize) or
  // as the reader scrolls to the real bottom (scroll), shrink the spacer toward
  // zero without moving the reader, and hand back to following once the reply
  // fills the viewport.
  function drainReleasedSpacer() {
    if (
      !refs.autoScrollRef.current ||
      refs.spacerHeightRef.current <= 0 ||
      refs.modeRef.current === "following-bottom" ||
      refs.modeRef.current === "anchored-to-message" ||
      refs.modeRef.current === "settling-jump" ||
      refs.autoscrollingRef.current
    ) {
      return false
    }

    const viewport = refs.viewportRef.current
    const content = refs.contentRef.current

    if (!viewport || !content) {
      return false
    }

    const contentBottom = getContentBottom({
      content,
      spacer: refs.spacerRef.current,
      viewport,
    })

    // How far the reader has scrolled into the reserved spacer zone. When the
    // viewport bottom has not yet reached the content bottom the reader is
    // above the spacer zone entirely, so the spacer must be left untouched.
    const overlap =
      viewport.scrollTop + viewport.clientHeight - contentBottom

    if (overlap <= 0) {
      return false
    }

    // Recompute the remaining spacer room from absolute geometry on every event
    // so the drain converges instead of over-draining.
    const nextSpacerHeight = Math.max(
      0,
      contentBottom +
        refs.spacerHeightRef.current -
        (viewport.scrollTop + viewport.clientHeight)
    )

    if (nextSpacerHeight === 0) {
      scrollToEnd({ behavior: "auto" })
      return true
    }

    setTailSpacerHeight(nextSpacerHeight)

    return false
  }

  function handleResize() {
    if (
      refs.modeRef.current === "following-bottom" &&
      refs.autoScrollRef.current
    ) {
      scrollToEnd({ behavior: "auto" })
      return
    }

    // Hold the anchored turn in place as content below it resizes. Otherwise the
    // shrinking content lets the browser clamp scrollTop and the turn drops.
    const previousSpacerHeight = refs.spacerHeightRef.current

    if (reanchorToAnchoredMessage()) {
      // The reply streaming below the anchor consumes the tail spacer as it
      // grows. Once the last of it is gone the reply has filled the viewport
      // and the reader is genuinely at the live edge, so autoScroll hands off
      // from the anchor hold to following the bottom. Requiring the >0 → 0
      // transition keeps a turn taller than the viewport (placed with no
      // spacer) held instead of yanked to the end.
      if (
        refs.autoScrollRef.current &&
        previousSpacerHeight > 0 &&
        refs.spacerHeightRef.current === 0
      ) {
        scrollToEnd({ behavior: "auto" })
      }

      return
    }

    // Drain a stranded spacer as the reply grows below it. Early return when
    // it hit zero so the following hand-off owns the frame.
    if (drainReleasedSpacer()) {
      return
    }

    scheduleStateCommit()
    scheduleVisibilitySync()
  }

  function observeVisibility() {
    const viewport = refs.viewportRef.current

    if (!viewport || visibilityListeners === 0) {
      return
    }

    if (typeof IntersectionObserver === "undefined") {
      scheduleVisibilitySync()
      return
    }

    if (!refs.visibilityObserverRef.current) {
      refs.visibilityObserverRef.current = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const messageId = (entry.target as HTMLElement).dataset.messageId

            if (!messageId) {
              continue
            }

            if (entry.isIntersecting) {
              refs.visibleMessageIdsRef.current.add(messageId)
            } else {
              refs.visibleMessageIdsRef.current.delete(messageId)
            }
          }

          scheduleVisibilitySync()
        },
        {
          root: viewport,
          // Shrink the root's top edge to the anchoring line so a previous turn
          // peeking in the scrollMargin + peek band is not reported as visible,
          // keeping visibleMessageIds consistent with currentAnchorId.
          rootMargin: `${-(
            refs.scrollMarginRef.current + refs.scrollPreviousItemPeekRef.current
          )}px 0px 0px 0px`,
          threshold: [0, 0.01, 0.5, 1],
        }
      )
    }

    refs.messageElementsRef.current.forEach((element) => {
      refs.visibilityObserverRef.current?.observe(element)
    })
    scheduleVisibilitySync()
  }

  function unobserveVisibility() {
    if (refs.visibilityFrameRef.current !== null) {
      window.cancelAnimationFrame(refs.visibilityFrameRef.current)
      refs.visibilityFrameRef.current = null
    }

    refs.visibilityObserverRef.current?.disconnect()
    refs.visibilityObserverRef.current = null
    refs.visibleMessageIdsRef.current.clear()
    setVisibility(EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE)
  }

  // Tracking is pay-for-what-you-use: the observer is created on the first
  // subscriber and torn down when the last one unsubscribes.
  function subscribeVisibility() {
    visibilityListeners += 1

    if (visibilityListeners === 1) {
      observeVisibility()
    }

    let subscribed = true

    return () => {
      if (!subscribed) {
        return
      }

      subscribed = false
      visibilityListeners -= 1

      if (visibilityListeners === 0) {
        unobserveVisibility()
      }
    }
  }

  const registerMessage: MessageScrollerRegisterMessage = (
    messageId,
    element,
    removedElement
  ) => {
    if (element) {
      refs.messageElementsRef.current.set(messageId, element)
      refs.visibilityObserverRef.current?.observe(element)
      scheduleVisibilitySync()

      if (refs.pendingScrollToMessageRef.current?.messageId === messageId) {
        schedulePendingScrollToMessageFlush()
      }

      return
    }

    if (
      removedElement &&
      refs.messageElementsRef.current.get(messageId) === removedElement
    ) {
      refs.messageElementsRef.current.delete(messageId)
      refs.visibleMessageIdsRef.current.delete(messageId)
      refs.visibilityObserverRef.current?.unobserve(removedElement)
      scheduleVisibilitySync()
    }
  }

  function userScrollIntent() {
    if (
      refs.modeRef.current === "following-bottom" ||
      refs.modeRef.current === "anchored-to-message" ||
      refs.modeRef.current === "settling-jump"
    ) {
      // A deliberate gesture releases auto-follow, turn-anchoring, and an
      // in-flight programmatic jump so re-pinning never fights the reader.
      refs.streamingTurnRef.current = null
      refs.modeRef.current = "free-scrolling"
    }
  }

  function setRootElement(element: HTMLDivElement | null) {
    refs.rootRef.current = element
  }

  function setViewportElement(element: HTMLDivElement | null) {
    refs.viewportRef.current = element
  }

  function setContentElement(element: HTMLDivElement | null) {
    refs.contentRef.current = element
  }

  function setSpacerElement(element: HTMLDivElement | null) {
    refs.spacerRef.current = element
    refs.spacerGapRef.current = getFlexGap(element?.parentElement ?? null)
  }

  function syncAfterScroll() {
    // A released spacer can be stranded if the stream ends before the reply
    // drains it (no more resizes to drive the drain). Let a scroll to the real
    // bottom finish the job and re-arm following once it hits zero.
    drainReleasedSpacer()
    commitScrollState()
    scheduleVisibilitySync()
    capturePrependAnchor()
  }

  const context: MessageScrollerContextValue = {
    autoscrolling,
    handleContentChange,
    handleResize,
    pendingDefaultScroll,
    preserveScrollOnPrependRef: refs.preserveScrollOnPrependRef,
    scrollable,
    scrollToEnd,
    scrollToMessage,
    scrollToStart,
    setContentElement,
    setRootElement,
    setSpacerElement,
    setViewportElement,
    subscribeVisibility,
    syncAfterScroll,
    userScrollIntent,
    viewportRef: refs.viewportRef,
    visibility,
  }

  // Mirror the latest prop values onto refs so callbacks stay stable.
  createEffect(() => {
    refs.scrollEdgeThresholdRef.current =
      config.scrollEdgeThreshold ?? DEFAULT_SCROLL_EDGE_THRESHOLD
    refs.scrollMarginRef.current =
      config.scrollMargin ?? DEFAULT_SCROLL_MARGIN
    refs.scrollPreviousItemPeekRef.current =
      config.scrollPreviousItemPeek ?? DEFAULT_SCROLL_PREVIOUS_ITEM_PEEK
  })

  createEffect(
    on(
      () => config.autoScroll ?? false,
      (autoScroll) => {
        refs.autoScrollRef.current = autoScroll

        if (
          autoScroll &&
          refs.modeRef.current === "following-bottom" &&
          refs.itemCountRef.current > 0
        ) {
          scrollToEnd({ behavior: "auto" })
          return
        }

        commitScrollState()
      },
      { defer: true }
    )
  )

  createEffect(
    on(
      () => config.defaultScrollPosition ?? "end",
      (position) => {
        defaultScrollPosition = position
        refs.defaultScrollPositionAppliedRef.current = false
        // A live prop change re-applies the opening position in place; it does
        // not hide the viewport again.
        applyDefaultScrollPosition()
      },
      { defer: true }
    )
  )

  onCleanup(() => {
    if (refs.stateFrameRef.current !== null) {
      window.cancelAnimationFrame(refs.stateFrameRef.current)
      refs.stateFrameRef.current = null
    }

    if (refs.visibilityFrameRef.current !== null) {
      window.cancelAnimationFrame(refs.visibilityFrameRef.current)
      refs.visibilityFrameRef.current = null
    }

    if (refs.autoscrollingTimeoutRef.current !== null) {
      window.clearTimeout(refs.autoscrollingTimeoutRef.current)
      refs.autoscrollingTimeoutRef.current = null
    }

    if (refs.pendingScrollFrameRef.current !== null) {
      window.cancelAnimationFrame(refs.pendingScrollFrameRef.current)
      refs.pendingScrollFrameRef.current = null
    }

    refs.visibilityObserverRef.current?.disconnect()
    refs.visibilityObserverRef.current = null
  })

  return {
    context,
    registerMessage,
  }
}

const MessageScrollerContext =
  createContext<MessageScrollerContextValue | null>(null)
const MessageScrollerItemContext =
  createContext<MessageScrollerRegisterMessage | null>(null)

function useMessageScrollerContext() {
  const context = useContext(MessageScrollerContext)

  if (!context) {
    throw new Error(
      "useMessageScroller must be used within a MessageScrollerProvider."
    )
  }

  return context
}

function useMessageScrollerItemContext() {
  const context = useContext(MessageScrollerItemContext)

  if (!context) {
    throw new Error(
      "MessageScrollerItem must be used within a MessageScrollerProvider."
    )
  }

  return context
}

function MessageScrollerProvider(props: MessageScrollerProviderProps) {
  const controller = createMessageScrollerController(props)

  return (
    <MessageScrollerContext.Provider value={controller.context}>
      <MessageScrollerItemContext.Provider value={controller.registerMessage}>
        {props.children}
      </MessageScrollerItemContext.Provider>
    </MessageScrollerContext.Provider>
  )
}

function useMessageScroller(): MessageScrollerCommands {
  const context = useMessageScrollerContext()

  return {
    scrollToEnd: context.scrollToEnd,
    scrollToMessage: context.scrollToMessage,
    scrollToStart: context.scrollToStart,
  }
}

function useMessageScrollerScrollable(): Accessor<MessageScrollerScrollable> {
  return useMessageScrollerContext().scrollable
}

function useMessageScrollerVisibility(): Accessor<MessageScrollerVisibilityState> {
  const context = useMessageScrollerContext()

  onMount(() => {
    const unsubscribe = context.subscribeVisibility()
    onCleanup(unsubscribe)
  })

  return context.visibility
}

export {
  AUTOSCROLLING_CLEAR_DELAY,
  DEFAULT_SCROLL_EDGE_THRESHOLD,
  DEFAULT_SCROLL_MARGIN,
  DEFAULT_SCROLL_PREVIOUS_ITEM_PEEK,
  EMPTY_MESSAGE_SCROLLER_SCROLLABLE,
  EMPTY_MESSAGE_SCROLLER_VISIBILITY_STATE,
  EMPTY_VISIBLE_MESSAGE_IDS,
  MessageScrollerProvider,
  SCROLL_POSITION_EPSILON,
  USER_SCROLL_KEYS,
  useMessageScroller,
  useMessageScrollerContext,
  useMessageScrollerItemContext,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
}

export type {
  MessageScrollerButtonDirection,
  MessageScrollerCommands,
  MessageScrollerContextValue,
  MessageScrollerDefaultScrollPosition,
  MessageScrollerMode,
  MessageScrollerProviderProps,
  MessageScrollerRegisterMessage,
  MessageScrollerScrollAlign,
  MessageScrollerScrollOptions,
  MessageScrollerScrollable,
  MessageScrollerVisibilityState,
  MutableRef,
}
