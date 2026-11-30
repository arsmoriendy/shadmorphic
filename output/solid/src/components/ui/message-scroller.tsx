import { ark } from "@ark-ui/solid"
import {
  ComponentProps,
  JSX,
  Show,
  children,
  createEffect,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js"
import { Button } from "#/components/ui/button"
import {
  USER_SCROLL_KEYS,
  useMessageScrollerContext,
  useMessageScrollerItemContext,
  type MessageScrollerButtonDirection,
  type MessageScrollerScrollable,
} from "#/lib/message-scroller"
import { cm } from "#/utils/cm"

type ElementEvent<T extends Element, E extends Event> = E & {
  currentTarget: T
  target: Element
}

function callEventHandler<T extends Element, E extends Event>(
  handler: JSX.EventHandlerUnion<T, E> | undefined,
  event: ElementEvent<T, E>
) {
  if (!handler) {
    return
  }

  if (typeof handler === "function") {
    handler(event)
    return
  }

  handler[0](handler[1], event)
}

function callRef<T extends Element>(ref: unknown, element: T | null) {
  if (element && typeof ref === "function") {
    ;(ref as (element: T) => void)(element)
  }
}

function scrollableAttribute(state: MessageScrollerScrollable) {
  const value = [state.start && "start", state.end && "end"]
    .filter(Boolean)
    .join(" ")

  return value || undefined
}

export type MessageScrollerProps = ComponentProps<typeof ark.div>

export function MessageScroller(props: MessageScrollerProps) {
  const context = useMessageScrollerContext()
  const [lprops, rprops] = splitProps(props, ["class", "ref"])

  function setRootRef(element: HTMLDivElement | null) {
    context.setRootElement(element)
    callRef(lprops.ref, element)
  }

  return (
    <ark.div
      ref={setRootRef}
      data-slot="message-scroller"
      data-scrollable={scrollableAttribute(context.scrollable())}
      data-autoscrolling={context.autoscrolling() ? "" : undefined}
      data-pending-scroll={context.pendingDefaultScroll() ? "" : undefined}
      class={cm("group/message-scroller relative flex size-full min-h-0 flex-col overflow-hidden", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageScrollerViewportProps = ComponentProps<typeof ark.div> & {
  preserveScrollOnPrepend?: boolean
}

export function MessageScrollerViewport(props: MessageScrollerViewportProps) {
  const context = useMessageScrollerContext()
  const [lprops, rprops] = splitProps(props, [
    "aria-label",
    "class",
    "onKeyDown",
    "onScroll",
    "onTouchMove",
    "onWheel",
    "preserveScrollOnPrepend",
    "ref",
    "role",
    "tabIndex",
  ])

  function setViewportRef(element: HTMLDivElement | null) {
    context.setViewportElement(element)
    callRef(lprops.ref, element)
  }

  function handleScroll(event: ElementEvent<HTMLDivElement, Event>) {
    context.syncAfterScroll()
    callEventHandler(lprops.onScroll, event)
  }

  function handleWheel(event: ElementEvent<HTMLDivElement, WheelEvent>) {
    context.userScrollIntent()
    callEventHandler(lprops.onWheel, event)
  }

  function handleTouchMove(event: ElementEvent<HTMLDivElement, TouchEvent>) {
    context.userScrollIntent()
    callEventHandler(lprops.onTouchMove, event)
  }

  function handleKeyDown(event: ElementEvent<HTMLDivElement, KeyboardEvent>) {
    if (USER_SCROLL_KEYS.has(event.key)) {
      context.userScrollIntent()
    }

    callEventHandler(lprops.onKeyDown, event)
  }

  createEffect(() => {
    context.preserveScrollOnPrependRef.current =
      lprops.preserveScrollOnPrepend ?? true
  })

  onMount(() => {
    const viewport = context.viewportRef.current

    if (!viewport || typeof ResizeObserver === "undefined") {
      return
    }

    // Coalesce into rAF: handleResize mutates the spacer inside the observed
    // content, and resizing an observed element during delivery fires a
    // ResizeObserver loop error.
    let frame = 0

    const observer = new ResizeObserver(() => {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(context.handleResize)
    })

    observer.observe(viewport)

    onCleanup(() => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    })
  })

  return (
    <ark.div
      ref={setViewportRef}
      role={lprops.role ?? "region"}
      aria-label={lprops["aria-label"] ?? "Messages"}
      tabIndex={lprops.tabIndex ?? 0}
      data-slot="message-scroller-viewport"
      data-scrollable={scrollableAttribute(context.scrollable())}
      data-autoscrolling={context.autoscrolling() ? "" : undefined}
      data-pending-scroll={context.pendingDefaultScroll() ? "" : undefined}
      class={cm("size-full min-h-0 min-w-0 scroll-fade-b scrollbar-thin scrollbar-gutter-stable overflow-y-auto overscroll-contain contain-content data-autoscrolling:scrollbar-thumb-transparent data-autoscrolling:scrollbar-track-transparent data-pending-scroll:invisible", lprops.class)}
      onKeyDown={handleKeyDown}
      onScroll={handleScroll}
      onTouchMove={handleTouchMove}
      onWheel={handleWheel}
      {...rprops}
    />
  )
}

export type MessageScrollerContentProps = ComponentProps<typeof ark.div> & {
  spacerClassName?: string
}

export function MessageScrollerContent(props: MessageScrollerContentProps) {
  const context = useMessageScrollerContext()
  const [lprops, rprops] = splitProps(props, [
    "aria-relevant",
    "children",
    "class",
    "ref",
    "role",
    "spacerClassName",
  ])
  const content = children(() => lprops.children)
  let contentElement: HTMLDivElement | null = null

  function setContentRef(element: HTMLDivElement | null) {
    contentElement = element
    context.setContentElement(element)
    callRef(lprops.ref, element)
  }

  onMount(() => {
    const element = contentElement

    if (!element) {
      return
    }

    context.handleContentChange()

    let frame = 0
    let mutationObserver: MutationObserver | undefined
    let resizeObserver: ResizeObserver | undefined

    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => {
        context.handleContentChange()
      })
      mutationObserver.observe(element, { childList: true })
    }

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        window.cancelAnimationFrame(frame)
        frame = window.requestAnimationFrame(context.handleResize)
      })
      resizeObserver.observe(element)
    }

    onCleanup(() => {
      window.cancelAnimationFrame(frame)
      mutationObserver?.disconnect()
      resizeObserver?.disconnect()
    })
  })

  return (
    <ark.div
      ref={setContentRef}
      role={lprops.role ?? "log"}
      aria-relevant={lprops["aria-relevant"] ?? "additions"}
      data-slot="message-scroller-content"
      class={cm("flex h-max min-h-full flex-col gap-6", lprops.class)}
      {...rprops}
    >
      {content()}
      <ark.div
        ref={context.setSpacerElement}
        aria-hidden="true"
        data-message-scroller-spacer=""
        hidden
        class={lprops.spacerClassName}
      />
    </ark.div>
  )
}

export type MessageScrollerItemProps = ComponentProps<typeof ark.div> & {
  messageId?: string
  scrollAnchor?: boolean
}

export function MessageScrollerItem(props: MessageScrollerItemProps) {
  const registerMessage = useMessageScrollerItemContext()
  const [lprops, rprops] = splitProps(props, [
    "class",
    "messageId",
    "ref",
    "scrollAnchor",
  ])

  let currentElement: HTMLDivElement | null = null
  let registeredId: string | null = null
  let registeredElement: HTMLDivElement | null = null

  function unregisterMessage() {
    if (registeredId !== null) {
      registerMessage(registeredId, null, registeredElement)
      registeredId = null
      registeredElement = null
    }
  }

  function syncRegistration() {
    const messageId = lprops.messageId ?? null
    const element = currentElement

    if (registeredId === messageId && registeredElement === element) {
      return
    }

    unregisterMessage()

    if (messageId && element) {
      registerMessage(messageId, element)
      registeredId = messageId
      registeredElement = element
    }
  }

  function setItemRef(element: HTMLDivElement | null) {
    currentElement = element
    syncRegistration()
    callRef(lprops.ref, element)
  }

  createEffect(() => {
    // Re-register when the id changes without remounting the row.
    lprops.messageId
    syncRegistration()
  })

  onCleanup(unregisterMessage)

  return (
    <ark.div
      ref={setItemRef}
      data-slot="message-scroller-item"
      data-message-id={lprops.messageId}
      data-scroll-anchor={lprops.scrollAnchor ? "true" : "false"}
      class={cm("min-w-0 shrink-0 [contain-intrinsic-size:auto_10rem] [content-visibility:auto]", lprops.class)}
      {...rprops}
    />
  )
}

export type MessageScrollerButtonProps = ComponentProps<typeof Button> & {
  behavior?: ScrollBehavior
  direction?: MessageScrollerButtonDirection
}

function MessageScrollerButtonContent(props: {
  direction: MessageScrollerButtonDirection
}) {
  return (
    <>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M12 5v14" />
        <path d="m19 12-7 7-7-7" />
      </svg>
      <span class="sr-only">
        {props.direction === "end" ? "Scroll to end" : "Scroll to start"}
      </span>
    </>
  )
}

export function MessageScrollerButton(props: MessageScrollerButtonProps) {
  const context = useMessageScrollerContext()
  const [lprops, rprops] = splitProps(props, [
    "behavior",
    "children",
    "class",
    "direction",
    "inert",
    "onClick",
    "scheme",
    "size",
    "tabIndex",
    "type",
  ])
  const content = children(() => lprops.children)
  const direction = () => lprops.direction ?? "end"
  const active = () => {
    const state = context.scrollable()

    return direction() === "start" ? state.start : state.end
  }

  function handleClick(event: ElementEvent<HTMLButtonElement, MouseEvent>) {
    if (!active()) {
      return
    }

    callEventHandler(lprops.onClick, event)

    if (event.defaultPrevented) {
      return
    }

    event.currentTarget.blur()

    const options = { behavior: lprops.behavior ?? "smooth" }

    if (direction() === "start") {
      context.scrollToStart(options)
    } else {
      context.scrollToEnd(options)
    }
  }

  return (
    <Button
      type={lprops.type ?? "button"}
      scheme={lprops.scheme ?? "secondary"}
      size={lprops.size ?? "icon-sm"}
      inert={!active()}
      tabIndex={active() ? lprops.tabIndex : -1}
      data-slot="message-scroller-button"
      data-direction={direction()}
      data-active={active() ? "true" : "false"}
      class={cm("absolute inset-s-1/2 -translate-x-1/2  bg-bg text-fg transition-[translate,scale,opacity] duration-200 hover:bg-muted hover:text-fg data-[active=false]:pointer-events-none data-[active=false]:scale-95 data-[active=false]:opacity-0 data-[active=false]:duration-400 data-[active=false]:ease-[cubic-bezier(0.7,0,0.84,0)] data-[active=true]:translate-y-0 data-[active=true]:scale-100 data-[active=true]:opacity-100 data-[active=true]:ease-[cubic-bezier(0.23,1,0.32,1)] data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180", lprops.class)}
      onClick={handleClick}
      {...rprops}
    >
      <Show
        when={content()}
        fallback={<MessageScrollerButtonContent direction={direction()} />}
      >
        {content()}
      </Show>
    </Button>
  )
}

export {
  MessageScrollerProvider,
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "#/lib/message-scroller"

export type {
  MessageScrollerProviderProps,
  MessageScrollerScrollable,
  MessageScrollerVisibilityState,
} from "#/lib/message-scroller"
