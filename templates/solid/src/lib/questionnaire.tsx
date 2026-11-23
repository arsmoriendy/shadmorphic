import {
  Accessor,
  createContext,
  createEffect,
  createMemo,
  createSignal,
  createUniqueId,
  JSX,
  onCleanup,
  useContext,
} from "solid-js"

export type QuestionnaireItemStatus = "unanswered" | "answered" | "skipped"
export type QuestionnaireShortcutMode = "letters" | "numbers"

export type QuestionnaireChoiceDefinition = {
  disabled?: boolean
  value: string
}

export type QuestionnaireItemDefinition = {
  choices?: readonly QuestionnaireChoiceDefinition[]
  disabled?: boolean
  name: string
  required?: boolean
}

export type QuestionnaireInputType =
  | "date"
  | "datetime-local"
  | "email"
  | "month"
  | "number"
  | "password"
  | "search"
  | "tel"
  | "text"
  | "time"
  | "url"
  | "week"

export type AnswerControlRegistration = {
  disabled: boolean
  element: HTMLInputElement
  id: string
} & (
  | {
      ownDisabled: boolean
      type: "choice"
      value: string
    }
  | {
      type: "input"
    }
)

export type ChoiceRegistration = {
  disabled: boolean
  value: string
}

export type ItemRegistration = {
  choices: readonly ChoiceRegistration[]
  disabled: boolean
  element: HTMLFieldSetElement
  focus: () => void
  focusInvalid: () => void
  getAnswerByElement: (
    element: Element
  ) => AnswerControlRegistration | null
  getAnswerByShortcut: (shortcut: string) => AnswerControlRegistration | null
  moveAnswerFocus: (
    element: Element,
    direction: "next" | "previous"
  ) => boolean
  name: string
  required: boolean
  reset: () => void
  skip: () => void
  status: QuestionnaireItemStatus
  validate: () => boolean
}

type PendingFocus = {
  name: string
  target: "invalid" | "item"
}

type QuestionnaireCollection = {
  enabledItems: readonly QuestionnaireItemDefinition[]
  itemByName: ReadonlyMap<string, QuestionnaireItemDefinition>
  items: readonly QuestionnaireItemDefinition[]
}

export type QuestionnaireRootState = {
  current: Accessor<number>
  first: Accessor<boolean>
  last: Accessor<boolean>
  total: Accessor<number>
}

export type QuestionnaireItemState = {
  active: Accessor<boolean>
  disabled: Accessor<boolean>
  invalid: Accessor<boolean>
  multiple: Accessor<boolean>
  required: Accessor<boolean>
  status: Accessor<QuestionnaireItemStatus>
}

export type QuestionnaireChoiceState = {
  checked: Accessor<boolean>
  disabled: Accessor<boolean>
  invalid: Accessor<boolean>
  shortcut: Accessor<string | null>
  type: Accessor<"checkbox" | "radio">
}

export type QuestionnaireInputState = {
  disabled: Accessor<boolean>
  filled: Accessor<boolean>
  invalid: Accessor<boolean>
}

export type QuestionnaireRootOptions = {
  defaultItem?: string
  item?: string
  items?: readonly QuestionnaireItemDefinition[]
  noValidate?: boolean
  onItemChange?: (item: string) => void
  onReset?: JSX.EventHandlerUnion<HTMLFormElement, Event>
  onSubmit?: JSX.EventHandlerUnion<HTMLFormElement, SubmitEvent>
  shortcuts?: QuestionnaireShortcutMode
}

export type QuestionnaireItemOptions = {
  "aria-describedby"?: string
  "aria-keyshortcuts"?: string
  disabled?: boolean
  invalid?: boolean
  multiple?: boolean
  name: string
  onStatusChange?: (status: QuestionnaireItemStatus) => void
  required?: boolean
}

export type QuestionnaireChoiceOptions = {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onChange?: JSX.ChangeEventHandlerUnion<HTMLInputElement, Event>
  value: string
}

export type QuestionnaireInputOptions = {
  defaultValue?: string | number | string[]
  disabled?: boolean
  onChange?: JSX.ChangeEventHandlerUnion<HTMLInputElement, Event>
  ref?: HTMLInputElement | ((element: HTMLInputElement) => void)
  type?: QuestionnaireInputType
  value?: string | number | string[]
}

export type QuestionnaireContextValue = QuestionnaireRootState & {
  activeItem: Accessor<ItemRegistration | null>
  activeItemName: Accessor<string | null>
  activeItemRequired: Accessor<boolean | null>
  activeItemStatus: Accessor<QuestionnaireItemStatus | null>
  domVersion: Accessor<number>
  goNext: () => void
  goPrevious: () => void
  itemDefinitionByName: Accessor<
    ReadonlyMap<string, QuestionnaireItemDefinition> | null
  >
  nativeValidation: Accessor<boolean>
  registerItem: (registration: ItemRegistration) => () => void
  shortcuts: Accessor<QuestionnaireShortcutMode | null>
  skipCurrent: () => void
  reset: () => void
  submitCurrent: () => void
}

export type QuestionnaireItemContextValue = {
  active: Accessor<boolean>
  disabled: Accessor<boolean>
  hasInputAnswer: Accessor<boolean>
  invalid: Accessor<boolean>
  multiple: Accessor<boolean>
  name: Accessor<string>
  registerAnswerControl: (
    registration: AnswerControlRegistration
  ) => () => void
  registerAnswerSelection: (
    answerId: string,
    defaultSelected: boolean
  ) => () => void
  registerDescription: (descriptionId: string) => () => void
  registerError: (errorId: string) => () => void
  required: Accessor<boolean>
  resetVersion: Accessor<number>
  selectedAnswerIds: Accessor<string[]>
  setAnswerDefault: (answerId: string, defaultSelected: boolean) => void
  setAnswerSelectionFromInteraction: (
    answerId: string,
    selected: boolean
  ) => void
  shortcutByAnswerId: Accessor<ReadonlyMap<string, string>>
  shortcutByChoiceValue: Accessor<ReadonlyMap<string, string> | null>
  shortcuts: Accessor<QuestionnaireShortcutMode | null>
  status: Accessor<QuestionnaireItemStatus>
  syncControlledAnswerSelection: (
    answerId: string,
    selected: boolean
  ) => void
}

type QuestionnaireChoiceInputBindings = {
  "aria-invalid": boolean | undefined
  "aria-keyshortcuts": string | undefined
  checked: boolean
  "data-checked": "" | undefined
  "data-unchecked": "" | undefined
  disabled: boolean
  id: string
  name: string | undefined
  onChange: JSX.ChangeEventHandler<HTMLInputElement, Event>
  ref: (element: HTMLInputElement) => void
  required: boolean
  type: "checkbox" | "radio"
  value: string
}

export type QuestionnaireChoiceContextValue = {
  inputProps: QuestionnaireChoiceInputBindings
  state: QuestionnaireChoiceState
}

type QuestionnaireInputBindings = {
  "aria-invalid": boolean | undefined
  "aria-keyshortcuts": string | undefined
  "data-disabled": "" | undefined
  "data-empty": "" | undefined
  "data-filled": "" | undefined
  "data-invalid": "" | undefined
  disabled: boolean
  form: "" | undefined
  id: string
  name: string | undefined
  onInput: JSX.InputEventHandler<HTMLInputElement, InputEvent>
  ref: (element: HTMLInputElement) => void
  type: QuestionnaireInputType
  value: string | number | string[] | undefined
}

const QuestionnaireContext = createContext<QuestionnaireContextValue>()
const QuestionnaireItemContext =
  createContext<QuestionnaireItemContextValue>()
const QuestionnaireChoiceContext =
  createContext<QuestionnaireChoiceContextValue>()

export function useQuestionnaireContext(
  component: string,
): QuestionnaireContextValue {
  const context = useContext(QuestionnaireContext)

  if (!context) {
    throw new Error(
      `${component} must be used within a Questionnaire component.`,
    )
  }

  return context
}

export function useQuestionnaireItemContext(
  component: string,
): QuestionnaireItemContextValue {
  const context = useContext(QuestionnaireItemContext)

  if (!context) {
    throw new Error(
      `${component} must be used within a QuestionnaireItem component.`,
    )
  }

  return context
}

export function useQuestionnaireChoiceContext(
  component: string,
): QuestionnaireChoiceContextValue {
  const context = useContext(QuestionnaireChoiceContext)

  if (!context) {
    throw new Error(
      `${component} must be used within a QuestionnaireChoice component.`,
    )
  }

  return context
}

function hasInputValue(value: unknown) {
  if (Array.isArray(value)) {
    return value.some((item) => String(item).trim().length > 0)
  }

  return (
    value !== undefined && value !== null && String(value).trim().length > 0
  )
}

function getShortcutKeys(shortcuts: QuestionnaireShortcutMode | null) {
  if (shortcuts === "letters") {
    return Array.from({ length: 26 }, (_, index) =>
      String.fromCharCode(65 + index),
    )
  }

  if (shortcuts === "numbers") {
    return Array.from({ length: 9 }, (_, index) => String(index + 1))
  }

  return []
}

function getShortcutFromKey(
  key: string,
  shortcuts: QuestionnaireShortcutMode,
) {
  const normalizedKey = shortcuts === "letters" ? key.toUpperCase() : key

  return getShortcutKeys(shortcuts).includes(normalizedKey)
    ? normalizedKey
    : null
}

function getAnswerKeyShortcuts(shortcut: string | null, filled: boolean) {
  return (
    [shortcut, filled ? "Enter" : null].filter(Boolean).join(" ") || undefined
  )
}

function isAnswerFilled(answer: AnswerControlRegistration) {
  if (answer.type === "choice") {
    return answer.element.checked
  }

  return (
    answer.element.hasAttribute("name") && hasInputValue(answer.element.value)
  )
}

function isEmptyNavigableInput(answer: AnswerControlRegistration | null) {
  return (
    answer?.type === "input" &&
    ["email", "password", "search", "tel", "text", "url"].includes(
      answer.element.type,
    ) &&
    !hasInputValue(answer.element.value)
  )
}

function isTextEntryTarget(element: Element) {
  if (
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLSelectElement
  ) {
    return true
  }

  if (element instanceof HTMLInputElement) {
    return !["button", "checkbox", "radio", "reset", "submit"].includes(
      element.type,
    )
  }

  return element instanceof HTMLElement && element.isContentEditable
}

function isRadioTarget(element: Element) {
  return element instanceof HTMLInputElement && element.type === "radio"
}

function compareItemOrder(
  firstItem: ItemRegistration,
  secondItem: ItemRegistration,
) {
  if (firstItem.element === secondItem.element) {
    return 0
  }

  const position = firstItem.element.compareDocumentPosition(
    secondItem.element,
  )

  if (position & Node.DOCUMENT_POSITION_FOLLOWING) {
    return -1
  }

  if (position & Node.DOCUMENT_POSITION_PRECEDING) {
    return 1
  }

  return 0
}

function compareAnswerOrder(
  firstAnswer: AnswerControlRegistration,
  secondAnswer: AnswerControlRegistration,
) {
  if (firstAnswer.element === secondAnswer.element) {
    return 0
  }

  const position = firstAnswer.element.compareDocumentPosition(
    secondAnswer.element,
  )

  if (position & Node.DOCUMENT_POSITION_FOLLOWING) {
    return -1
  }

  if (position & Node.DOCUMENT_POSITION_PRECEDING) {
    return 1
  }

  return 0
}

function createQuestionnaireCollection(
  items: readonly QuestionnaireItemDefinition[] | undefined,
): QuestionnaireCollection | null {
  if (items === undefined) {
    return null
  }

  return {
    enabledItems: items.filter((item) => !item.disabled),
    itemByName: new Map(
      items.map((item): [string, QuestionnaireItemDefinition] => [
        item.name,
        item,
      ]),
    ),
    items,
  }
}

function getInitialItemName(
  collection: QuestionnaireCollection | null,
  defaultItem: string | undefined,
) {
  if (!collection) {
    return defaultItem ?? null
  }

  const defaultDefinition = defaultItem
    ? collection.itemByName.get(defaultItem)
    : undefined

  if (defaultDefinition && !defaultDefinition.disabled) {
    return defaultDefinition.name
  }

  return collection.enabledItems[0]?.name ?? null
}

function getShortcutByChoiceValue(
  item: QuestionnaireItemDefinition | undefined,
  shortcuts: QuestionnaireShortcutMode | null,
) {
  const shortcutByChoiceValue = new Map<string, string>()

  if (!item || !shortcuts) {
    return shortcutByChoiceValue
  }

  const keys = getShortcutKeys(shortcuts)
  let shortcutIndex = 0

  for (const choice of item.choices ?? []) {
    if (choice.disabled) {
      continue
    }

    const shortcut = keys[shortcutIndex]

    if (!shortcut) {
      break
    }

    shortcutByChoiceValue.set(choice.value, shortcut)
    shortcutIndex += 1
  }

  return shortcutByChoiceValue
}

function getCollectionDefinitionWarnings(
  collection: QuestionnaireCollection,
  defaultItem: string | undefined,
) {
  const warnings: string[] = []
  const itemNames = new Set<string>()

  for (const item of collection.items) {
    if (itemNames.has(item.name)) {
      warnings.push(`Item name "${item.name}" is defined more than once.`)
    }

    itemNames.add(item.name)

    const choiceValues = new Set<string>()

    for (const choice of item.choices ?? []) {
      if (choiceValues.has(choice.value)) {
        warnings.push(
          `Choice value "${choice.value}" is defined more than once in item "${item.name}".`,
        )
      }

      choiceValues.add(choice.value)
    }
  }

  if (defaultItem) {
    const defaultDefinition = collection.itemByName.get(defaultItem)

    if (!defaultDefinition || defaultDefinition.disabled) {
      warnings.push(
        `defaultItem "${defaultItem}" does not identify an enabled item. The first enabled item will be used instead.`,
      )
    }
  }

  return warnings
}

function getCollectionRegistrationWarnings(
  collection: QuestionnaireCollection,
  registrations: readonly ItemRegistration[],
  shortcuts: QuestionnaireShortcutMode | null,
) {
  const warnings: string[] = []
  const registrationByName = new Map(
    registrations.map((registration): [string, ItemRegistration] => [
      registration.name,
      registration,
    ]),
  )

  for (const definition of collection.items) {
    const registration = registrationByName.get(definition.name)

    if (!registration) {
      if (!definition.disabled) {
        warnings.push(
          `Item "${definition.name}" is defined but has no rendered QuestionnaireItem.`,
        )
      }

      continue
    }

    if (registration.disabled !== Boolean(definition.disabled)) {
      warnings.push(
        `Item "${definition.name}" has different disabled values in Root.items and QuestionnaireItem.`,
      )
    }

    if (registration.required !== Boolean(definition.required)) {
      warnings.push(
        `Item "${definition.name}" has different required values in Root.items and QuestionnaireItem.`,
      )
    }

    const definedChoices = definition.choices ?? []
    const definedChoiceByValue = new Map(
      definedChoices.map((choice): [string, QuestionnaireChoiceDefinition] => [
        choice.value,
        choice,
      ]),
    )
    const registeredChoiceByValue = new Map(
      registration.choices.map((choice): [string, ChoiceRegistration] => [
        choice.value,
        choice,
      ]),
    )

    for (const choice of definedChoices) {
      const registeredChoice = registeredChoiceByValue.get(choice.value)

      if (!registeredChoice) {
        warnings.push(
          `Choice "${choice.value}" is defined for item "${definition.name}" but has no rendered QuestionnaireChoice.`,
        )
        continue
      }

      if (registeredChoice.disabled !== Boolean(choice.disabled)) {
        warnings.push(
          `Choice "${choice.value}" in item "${definition.name}" has different disabled values in Root.items and QuestionnaireChoice.`,
        )
      }
    }

    if (shortcuts) {
      for (const choice of registration.choices) {
        if (!definedChoiceByValue.has(choice.value)) {
          warnings.push(
            `Rendered choice "${choice.value}" in item "${definition.name}" is missing from Root.items and will not receive a shortcut.`,
          )
        }
      }

      const definedOrder = definedChoices
        .filter((choice) => !choice.disabled)
        .map((choice) => choice.value)
      const registeredOrder = registration.choices
        .filter((choice) => !choice.disabled)
        .map((choice) => choice.value)

      const sameChoices =
        definedOrder.length > 0 &&
        definedOrder.length === registeredOrder.length &&
        definedOrder.every((choiceValue) =>
          registeredOrder.includes(choiceValue),
        )

      if (
        sameChoices &&
        definedOrder.some(
          (choiceValue, index) => choiceValue !== registeredOrder[index],
        )
      ) {
        warnings.push(
          `Choice order for item "${definition.name}" differs between Root.items and the rendered QuestionnaireChoice elements.`,
        )
      }
    }
  }

  for (const registration of registrations) {
    if (
      !registration.disabled &&
      !collection.itemByName.has(registration.name)
    ) {
      warnings.push(
        `Rendered item "${registration.name}" is missing from Root.items and is excluded from the questionnaire collection.`,
      )
    }
  }

  return warnings
}

type FormResetEvent = Parameters<
  JSX.EventHandler<HTMLFormElement, Event>
>[0]
type FormSubmitEvent = Parameters<
  JSX.EventHandler<HTMLFormElement, SubmitEvent>
>[0]
type FormKeyboardEvent = Parameters<
  JSX.EventHandler<HTMLFormElement, KeyboardEvent>
>[0]
type InputChangeEvent = Parameters<
  JSX.ChangeEventHandler<HTMLInputElement, Event>
>[0]

export function invokeEventHandler<T, E extends Event>(
  handler: JSX.EventHandlerUnion<T, E> | undefined,
  event: E & { currentTarget: T; target: Element },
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

function invokeInputChangeHandler(
  handler: JSX.ChangeEventHandlerUnion<HTMLInputElement, Event> | undefined,
  event: InputChangeEvent,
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

export function createQuestionnaireRoot(options: QuestionnaireRootOptions) {
  const collection = createMemo(() =>
    createQuestionnaireCollection(options.items),
  )
  const [registrations, setRegistrations] = createSignal<ItemRegistration[]>(
    [],
  )
  const [uncontrolledItem, setUncontrolledItem] = createSignal<string | null>(
    getInitialItemName(
      createQuestionnaireCollection(options.items),
      options.defaultItem,
    ),
  )
  const [rootElement, setRootElement] = createSignal<HTMLFormElement | null>(
    null,
  )
  const [domVersion, setDomVersion] = createSignal(0)
  let pendingFocus: PendingFocus | null = null
  const controlled = () => options.item !== undefined
  const activeItemName = () =>
    controlled() ? (options.item ?? null) : uncontrolledItem()
  let previousActiveItemName = activeItemName()
  const nativeValidation = () => options.noValidate === false
  const shortcuts = () => options.shortcuts ?? null

  let activeWarnings = new Set<string>()

  createEffect(() => {
    if (!import.meta.env.DEV) {
      return
    }

    const warningCollection = collection()
    const defaultItem = options.defaultItem
    const shortcutMode = shortcuts()
    const root = rootElement()
    registrations()

    if (!warningCollection || !root) {
      activeWarnings = new Set()
      return
    }

    queueMicrotask(() => {
      if (!warningCollection || !rootElement()) {
        return
      }

      const warnings = [
        ...getCollectionDefinitionWarnings(warningCollection, defaultItem),
        ...getCollectionRegistrationWarnings(
          warningCollection,
          registrations(),
          shortcutMode,
        ),
      ]
      const nextWarnings = new Set(warnings)

      for (const warning of nextWarnings) {
        if (!activeWarnings.has(warning)) {
          console.warn(`[Questionnaire] ${warning}`)
        }
      }

      activeWarnings = nextWarnings
    })
  })

  createEffect(() => {
    const root = rootElement()

    if (!root || typeof MutationObserver === "undefined") {
      return
    }

    const observer = new MutationObserver(() => {
      setDomVersion((version) => version + 1)
    })

    observer.observe(root, { childList: true, subtree: true })

    onCleanup(() => observer.disconnect())
  })

  const runtimeItems = createMemo(() => {
    domVersion()

    return registrations()
      .filter((registration) => !registration.disabled)
      .sort(compareItemOrder)
  })
  const runtimeItemByName = createMemo(
    () =>
      new Map(
        runtimeItems().map((runtimeItem): [string, ItemRegistration] => [
          runtimeItem.name,
          runtimeItem,
        ]),
      ),
  )
  const logicalItems = createMemo(
    () => collection()?.enabledItems ?? runtimeItems(),
  )
  const currentIndex = createMemo(() => {
    const name = activeItemName()

    return name
      ? logicalItems().findIndex((logicalItem) => logicalItem.name === name)
      : -1
  })
  const activeItem = createMemo(() => {
    const name = activeItemName()

    if (currentIndex() < 0 || !name) {
      return null
    }

    return runtimeItemByName().get(name) ?? null
  })
  const activeDefinition = createMemo(() => {
    const name = activeItemName()

    return name ? collection()?.itemByName.get(name) : undefined
  })
  const activeItemRequired = createMemo(() => {
    if (currentIndex() < 0) {
      return null
    }

    const definition = activeDefinition()

    if (definition) {
      return Boolean(definition.required)
    }

    return activeItem()?.required ?? false
  })
  const activeItemStatus = createMemo<QuestionnaireItemStatus | null>(() => {
    if (currentIndex() < 0) {
      return null
    }

    return activeItem()?.status ?? (activeItemName() ? "unanswered" : null)
  })
  const orderedRegistrations = createMemo(() => {
    const activeCollection = collection()

    if (!activeCollection) {
      return runtimeItems()
    }

    return activeCollection.enabledItems.flatMap((definition) => {
      const registration = runtimeItemByName().get(definition.name)

      return registration ? [registration] : []
    })
  })
  const total = createMemo(() => logicalItems().length)
  const current = createMemo(() => (currentIndex() < 0 ? 0 : currentIndex() + 1))
  const first = createMemo(() => total() > 0 && currentIndex() === 0)
  const last = createMemo(() => total() > 0 && currentIndex() === total() - 1)

  function setItem(
    nextItem: string,
    focusTarget: PendingFocus["target"] = "item",
  ) {
    if (nextItem === activeItemName()) {
      return
    }

    pendingFocus = { name: nextItem, target: focusTarget }

    if (!controlled()) {
      setUncontrolledItem(nextItem)
    }

    options.onItemChange?.(nextItem)
  }

  createEffect(() => {
    if (total() === 0) {
      return
    }

    if (currentIndex() < 0) {
      if (!controlled() && activeItemName() === null) {
        setUncontrolledItem(logicalItems()[0].name)
        return
      }

      setItem(logicalItems()[0].name)
      return
    }

    const pending = pendingFocus
    const activeItemChanged = previousActiveItemName !== activeItemName()

    previousActiveItemName = activeItemName()

    if (!pending || pending.name !== activeItemName()) {
      if (controlled() && activeItemChanged) {
        pendingFocus = null
        activeItem()?.focus()
      }

      return
    }

    if (pending.target === "invalid") {
      activeItem()?.focusInvalid()
    } else {
      activeItem()?.focus()
    }

    pendingFocus = null
  })

  function registerItem(registration: ItemRegistration) {
    setRegistrations((currentRegistrations) => [
      ...currentRegistrations.filter(
        (currentRegistration) =>
          currentRegistration.element !== registration.element &&
          currentRegistration.name !== registration.name,
      ),
      registration,
    ])

    return () => {
      setRegistrations((currentRegistrations) =>
        currentRegistrations.filter(
          (currentRegistration) => currentRegistration !== registration,
        ),
      )
    }
  }

  function goPrevious() {
    if (currentIndex() <= 0) {
      return
    }

    setItem(logicalItems()[currentIndex() - 1].name)
  }

  function goNext() {
    const item = activeItem()

    if (!item || currentIndex() >= total() - 1) {
      return
    }

    if (!item.validate()) {
      item.focusInvalid()
      return
    }

    setItem(logicalItems()[currentIndex() + 1].name)
  }

  function confirmCurrent() {
    const item = activeItem()

    if (!item) {
      return
    }

    if (!item.validate()) {
      item.focusInvalid()
      return
    }

    if (last()) {
      rootElement()?.requestSubmit()
      return
    }

    setItem(logicalItems()[currentIndex() + 1].name)
  }

  function skipCurrent() {
    const item = activeItem()

    if (!item || item.required) {
      return
    }

    item.skip()

    if (!last()) {
      setItem(logicalItems()[currentIndex() + 1].name)
      return
    }

    queueMicrotask(() => {
      rootElement()?.requestSubmit()
    })
  }

  function handleReset(event: FormResetEvent) {
    invokeEventHandler(options.onReset, event)

    if (event.defaultPrevented) {
      return
    }

    resetAnswers()
  }

  function resetAnswers() {
    for (const registration of registrations()) {
      registration.reset()
    }

    const activeCollection = collection()
    const resetItemName = activeCollection
      ? getInitialItemName(activeCollection, options.defaultItem)
      : (runtimeItems().find(
          (registration) => registration.name === options.defaultItem,
        )?.name ?? runtimeItems()[0]?.name)

    if (resetItemName) {
      setItem(resetItemName)
    }
  }

  function handleSubmit(event: FormSubmitEvent) {
    const firstInvalidItem = orderedRegistrations().find(
      (registration) => !registration.validate(),
    )

    if (firstInvalidItem) {
      event.preventDefault()
      setItem(firstInvalidItem.name, "invalid")

      if (firstInvalidItem.name === activeItemName()) {
        firstInvalidItem.focusInvalid()
        pendingFocus = null
      }

      return
    }

    invokeEventHandler(options.onSubmit, event)
  }

  function handleKeyDown(event: FormKeyboardEvent) {
    const item = activeItem()

    if (
      event.defaultPrevented ||
      event.isComposing ||
      event.keyCode === 229 ||
      !item ||
      !(event.target instanceof Element)
    ) {
      return
    }

    if (
      event.key === "Enter" &&
      (event.metaKey || event.ctrlKey) &&
      !event.altKey &&
      !event.shiftKey
    ) {
      event.preventDefault()

      if (!event.repeat) {
        confirmCurrent()
      }

      return
    }

    if (event.metaKey || event.ctrlKey || event.altKey) {
      return
    }

    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      const moved = item.moveAnswerFocus(
        event.target,
        event.key === "ArrowDown" ? "next" : "previous",
      )

      if (moved) {
        event.preventDefault()
        return
      }
    }

    if (
      (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
      !isTextEntryTarget(event.target) &&
      !isRadioTarget(event.target)
    ) {
      event.preventDefault()

      if (event.repeat) {
        return
      }

      if (event.key === "ArrowLeft") {
        goPrevious()
      } else if (item.status !== "unanswered") {
        goNext()
      }

      return
    }

    if (event.key === "Enter") {
      const answer = item.getAnswerByElement(event.target)

      if (!answer) {
        return
      }

      event.preventDefault()

      if (!event.repeat && isAnswerFilled(answer)) {
        confirmCurrent()
      }

      return
    }

    const shortcutMode = shortcuts()

    if (!shortcutMode || isTextEntryTarget(event.target)) {
      return
    }

    const shortcut = getShortcutFromKey(event.key, shortcutMode)
    const answer = shortcut ? item.getAnswerByShortcut(shortcut) : null

    if (!answer) {
      return
    }

    event.preventDefault()

    if (event.repeat) {
      return
    }

    answer.element.focus()

    if (answer.type === "choice") {
      answer.element.click()
    }
  }

  const context: QuestionnaireContextValue = {
    activeItem,
    activeItemName,
    activeItemRequired,
    activeItemStatus,
    current,
    domVersion,
    first,
    goNext,
    goPrevious,
    itemDefinitionByName: () => collection()?.itemByName ?? null,
    last,
    nativeValidation,
    registerItem,
    reset: resetAnswers,
    shortcuts,
    skipCurrent,
    submitCurrent: confirmCurrent,
    total,
  }

  return {
    context,
    handleKeyDown,
    handleReset,
    handleSubmit,
    setElement: setRootElement,
    state: { current, first, last, total } satisfies QuestionnaireRootState,
  }
}

export function createQuestionnaireItem(options: QuestionnaireItemOptions) {
  const root = useQuestionnaireContext("Questionnaire.Item")
  const [element, setElement] = createSignal<HTMLFieldSetElement | null>(null)
  const [answerControlRegistrations, setAnswerControlRegistrations] =
    createSignal<AnswerControlRegistration[]>([])
  const [validationAttempted, setValidationAttempted] =
    createSignal(false)
  const [selectedAnswerIds, setSelectedAnswerIds] = createSignal<string[]>([])
  const [skipped, setSkipped] = createSignal(false)
  const [resetVersion, setResetVersion] = createSignal(0)
  const [descriptionIds, setDescriptionIds] = createSignal<string[]>([])
  const [errorIds, setErrorIds] = createSignal<string[]>([])
  let defaultSelectedAnswerIds: string[] = []
  let previousMultiple = Boolean(options.multiple)
  let previousStatus: QuestionnaireItemStatus = "unanswered"

  const disabled = () => Boolean(options.disabled)
  const multiple = () => Boolean(options.multiple)
  const required = () => Boolean(options.required)
  const externallyInvalid = () => Boolean(options.invalid)
  const active = () => !disabled() && root.activeItemName() === options.name
  const answerControls = createMemo(() => {
    root.domVersion()

    return [...answerControlRegistrations()].sort(compareAnswerOrder)
  })
  const answers = createMemo(() =>
    answerControls().filter((registration) => !registration.disabled),
  )
  const answered = createMemo(() =>
    answers().some((answer) => selectedAnswerIds().includes(answer.id)),
  )
  const status = createMemo<QuestionnaireItemStatus>(() => {
    if (skipped()) {
      return "skipped"
    }

    return answered() ? "answered" : "unanswered"
  })
  const intentionallySkipped = createMemo(
    () => status() === "skipped" && !required(),
  )
  const valid = createMemo(
    () =>
      disabled() ||
      intentionallySkipped() ||
      (!externallyInvalid() && status() === "answered"),
  )
  const invalid = createMemo(
    () =>
      !disabled() &&
      !intentionallySkipped() &&
      (externallyInvalid() || (validationAttempted() && !valid())),
  )
  const hasInputAnswer = createMemo(() =>
    answers().some((answer) => answer.type === "input"),
  )
  const shortcutByChoiceValue = createMemo(() => {
    const itemDefinition = root.itemDefinitionByName()?.get(options.name)

    return root.itemDefinitionByName()
      ? getShortcutByChoiceValue(itemDefinition, root.shortcuts())
      : null
  })
  const shortcutByAnswerId = createMemo(() => {
    if (shortcutByChoiceValue()) {
      return new Map<string, string>()
    }

    const keys = getShortcutKeys(root.shortcuts())
    const shortcutAnswers = answers().filter(
      (answer) => answer.type === "choice",
    )

    return new Map(
      shortcutAnswers
        .slice(0, keys.length)
        .map((answer, index): [string, string] => [
          answer.id,
          keys[index],
        ]),
    )
  })
  const describedBy = createMemo(
    () =>
      [
        ...descriptionIds(),
        ...(invalid() ? errorIds() : []),
        options["aria-describedby"],
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  )
  const keyShortcuts = createMemo(
    () =>
      [
        options["aria-keyshortcuts"],
        active() ? "Meta+Enter Control+Enter" : undefined,
        active() && answers().length ? "ArrowUp ArrowDown" : undefined,
        active() && !root.first() ? "ArrowLeft" : undefined,
        active() && !root.last() && status() !== "unanswered"
          ? "ArrowRight"
          : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
  )

  createEffect(() => {
    const nextStatus = status()

    if (previousStatus === nextStatus) {
      return
    }

    previousStatus = nextStatus
    options.onStatusChange?.(nextStatus)
  })

  function updateAnswerSelected(answerId: string, selected: boolean) {
    const multi = multiple()

    setSelectedAnswerIds((currentAnswerIds) => {
      if (!selected) {
        return currentAnswerIds.filter(
          (currentAnswerId) => currentAnswerId !== answerId,
        )
      }

      if (!multi) {
        return [answerId]
      }

      return currentAnswerIds.includes(answerId)
        ? currentAnswerIds
        : [...currentAnswerIds, answerId]
    })
  }

  function setAnswerSelectionFromInteraction(
    answerId: string,
    selected: boolean,
  ) {
    setSkipped(false)
    updateAnswerSelected(answerId, selected)
  }

  function syncControlledAnswerSelection(
    answerId: string,
    selected: boolean,
  ) {
    if (selected) {
      setSkipped(false)
    }

    updateAnswerSelected(answerId, selected)
  }

  function registerAnswerSelection(
    answerId: string,
    defaultSelected: boolean,
  ) {
    if (defaultSelected) {
      defaultSelectedAnswerIds = [
        ...defaultSelectedAnswerIds.filter(
          (currentAnswerId) => currentAnswerId !== answerId,
        ),
        answerId,
      ]

      const multi = multiple()

      setSelectedAnswerIds((currentAnswerIds) => {
        if (!multi) {
          return currentAnswerIds.length ? currentAnswerIds : [answerId]
        }

        return currentAnswerIds.includes(answerId)
          ? currentAnswerIds
          : [...currentAnswerIds, answerId]
      })
    }

    return () => {
      defaultSelectedAnswerIds = defaultSelectedAnswerIds.filter(
        (currentAnswerId) => currentAnswerId !== answerId,
      )
      setSelectedAnswerIds((currentAnswerIds) =>
        currentAnswerIds.filter(
          (currentAnswerId) => currentAnswerId !== answerId,
        ),
      )
    }
  }

  function setAnswerDefault(answerId: string, defaultSelected: boolean) {
    if (defaultSelected) {
      defaultSelectedAnswerIds = defaultSelectedAnswerIds.includes(answerId)
        ? defaultSelectedAnswerIds
        : [...defaultSelectedAnswerIds, answerId]

      return
    }

    defaultSelectedAnswerIds = defaultSelectedAnswerIds.filter(
      (currentAnswerId) => currentAnswerId !== answerId,
    )
  }

  function registerAnswerControl(registration: AnswerControlRegistration) {
    setAnswerControlRegistrations((currentRegistrations) => [
      ...currentRegistrations.filter(
        (currentRegistration) =>
          currentRegistration.element !== registration.element &&
          currentRegistration.id !== registration.id,
      ),
      registration,
    ])

    return () => {
      setAnswerControlRegistrations((currentRegistrations) =>
        currentRegistrations.filter(
          (currentRegistration) => currentRegistration !== registration,
        ),
      )
    }
  }

  function registerDescription(descriptionId: string) {
    setDescriptionIds((currentDescriptionIds) =>
      currentDescriptionIds.includes(descriptionId)
        ? currentDescriptionIds
        : [...currentDescriptionIds, descriptionId],
    )

    return () => {
      setDescriptionIds((currentDescriptionIds) =>
        currentDescriptionIds.filter(
          (currentDescriptionId) => currentDescriptionId !== descriptionId,
        ),
      )
    }
  }

  function registerError(errorId: string) {
    setErrorIds((currentErrorIds) =>
      currentErrorIds.includes(errorId)
        ? currentErrorIds
        : [...currentErrorIds, errorId],
    )

    return () => {
      setErrorIds((currentErrorIds) =>
        currentErrorIds.filter(
          (currentErrorId) => currentErrorId !== errorId,
        ),
      )
    }
  }

  function validate() {
    setValidationAttempted(true)

    if (!valid()) {
      return false
    }

    if (!root.nativeValidation()) {
      return true
    }

    const invalidAnswer = answers().find(
      (answer) =>
        isAnswerFilled(answer) &&
        answer.element.willValidate &&
        !answer.element.validity.valid,
    )

    if (!invalidAnswer) {
      return true
    }

    invalidAnswer.element.focus()
    invalidAnswer.element.reportValidity()

    return false
  }

  function focus() {
    element()?.focus()
  }

  function focusInvalid() {
    const fieldset = element()
    const selectedInput = fieldset?.querySelector<HTMLInputElement>(
      "input[data-filled][name]:not(:disabled)",
    )
    const firstControl = fieldset?.querySelector<HTMLElement>(
      "input:not([type=hidden]):not(:disabled), textarea:not(:disabled)",
    )
    const target = selectedInput ?? firstControl ?? fieldset

    target?.focus()
  }

  function reset() {
    setValidationAttempted(false)
    setSkipped(false)
    setSelectedAnswerIds(
      multiple()
        ? [...defaultSelectedAnswerIds]
        : defaultSelectedAnswerIds.slice(0, 1),
    )
    setResetVersion((version) => version + 1)
  }

  function skip() {
    if (required()) {
      return
    }

    setSelectedAnswerIds([])
    setSkipped(true)
  }

  createEffect(() => {
    const wasMultiple = previousMultiple
    const multi = multiple()

    previousMultiple = multi

    if (!wasMultiple || multi) {
      return
    }

    setSelectedAnswerIds((currentAnswerIds) => {
      const selectedAnswer = answers().find((answer) =>
        currentAnswerIds.includes(answer.id),
      )

      return selectedAnswer ? [selectedAnswer.id] : []
    })
  })

  function getAnswerByElement(answerElement: Element) {
    return (
      answers().find((answer) => answer.element === answerElement) ?? null
    )
  }

  function getAnswerByShortcut(shortcut: string) {
    const choiceShortcuts = shortcutByChoiceValue()

    if (choiceShortcuts) {
      const choiceValue = Array.from(choiceShortcuts.entries()).find(
        ([, choiceShortcut]) => choiceShortcut === shortcut,
      )?.[0]

      return (
        answers().find(
          (answer) =>
            answer.type === "choice" && answer.value === choiceValue,
        ) ?? null
      )
    }

    const answerId = Array.from(shortcutByAnswerId().entries()).find(
      ([, answerShortcut]) => answerShortcut === shortcut,
    )?.[0]

    return answers().find((answer) => answer.id === answerId) ?? null
  }

  function moveAnswerFocus(
    currentElement: Element,
    direction: "next" | "previous",
  ) {
    const registeredAnswers = answers()
    const currentIndex = registeredAnswers.findIndex(
      (answer) => answer.element === currentElement,
    )
    const currentAnswer =
      currentIndex < 0 ? null : (registeredAnswers[currentIndex] ?? null)

    if (
      !registeredAnswers.length ||
      (isTextEntryTarget(currentElement) &&
        !isEmptyNavigableInput(currentAnswer)) ||
      (currentIndex < 0 && currentElement !== element())
    ) {
      return false
    }

    const nextAnswer =
      currentIndex < 0
        ? (registeredAnswers.find(isAnswerFilled) ??
          (direction === "next"
            ? registeredAnswers[0]
            : registeredAnswers[registeredAnswers.length - 1]))
        : registeredAnswers[
            (currentIndex +
              (direction === "next" ? 1 : -1) +
              registeredAnswers.length) %
              registeredAnswers.length
          ]

    if (!nextAnswer || nextAnswer.element === currentElement) {
      return false
    }

    if (
      currentIndex >= 0 &&
      isRadioTarget(currentElement) &&
      isRadioTarget(nextAnswer.element)
    ) {
      return false
    }

    nextAnswer.element.focus()

    if (nextAnswer.type === "choice" && isRadioTarget(nextAnswer.element)) {
      nextAnswer.element.click()
    }

    return true
  }

  createEffect(() => {
    const fieldset = element()

    if (!fieldset) {
      return
    }

    const registration: ItemRegistration = {
      choices: answerControls().flatMap((answer) =>
        answer.type === "choice"
          ? [{ disabled: answer.ownDisabled, value: answer.value }]
          : [],
      ),
      disabled: disabled(),
      element: fieldset,
      focus,
      focusInvalid,
      getAnswerByElement,
      getAnswerByShortcut,
      moveAnswerFocus,
      name: options.name,
      required: required(),
      reset,
      skip,
      status: status(),
      validate,
    }
    const unregister = root.registerItem(registration)

    onCleanup(unregister)
  })

  const context: QuestionnaireItemContextValue = {
    active,
    disabled,
    hasInputAnswer,
    invalid,
    multiple,
    name: () => options.name,
    registerAnswerControl,
    registerAnswerSelection,
    registerDescription,
    registerError,
    required,
    resetVersion,
    selectedAnswerIds,
    setAnswerDefault,
    setAnswerSelectionFromInteraction,
    shortcutByAnswerId,
    shortcutByChoiceValue,
    shortcuts: root.shortcuts,
    status,
    syncControlledAnswerSelection,
  }

  return {
    context,
    describedBy,
    keyShortcuts,
    setElement,
    state: {
      active,
      disabled,
      invalid,
      multiple,
      required,
      status,
    } satisfies QuestionnaireItemState,
  }
}

export function createQuestionnaireChoice(
  options: QuestionnaireChoiceOptions,
) {
  const item = useQuestionnaireItemContext("Questionnaire.Choice")
  const answerId = createUniqueId()
  const [inputElement, setInputElement] =
    createSignal<HTMLInputElement | null>(null)
  const initialDefaultChecked = Boolean(options.defaultChecked)
  const controlled = () => options.checked !== undefined
  const disabled = () => item.disabled() || Boolean(options.disabled)
  const selected = () => item.selectedAnswerIds().includes(answerId)
  const checked = () => {
    if (!controlled()) {
      return selected()
    }

    return item.status() === "skipped" ? false : Boolean(options.checked)
  }
  const type = () => (item.multiple() ? "checkbox" : "radio")
  const shortcut = () =>
    item.shortcutByChoiceValue()?.get(options.value) ??
    item.shortcutByAnswerId().get(answerId) ??
    null

  function handleChange(event: InputChangeEvent) {
    invokeInputChangeHandler(options.onChange, event)

    if (event.defaultPrevented) {
      return
    }

    if (!controlled()) {
      item.setAnswerSelectionFromInteraction(
        answerId,
        event.currentTarget.checked,
      )
      return
    }

    if (
      item.status() === "skipped" &&
      Boolean(options.checked) === event.currentTarget.checked
    ) {
      item.setAnswerSelectionFromInteraction(
        answerId,
        Boolean(options.checked),
      )
      return
    }

    event.currentTarget.checked =
      item.status() === "skipped" ? false : Boolean(options.checked)
  }

  createEffect(() => {
    const unregister = item.registerAnswerSelection(
      answerId,
      initialDefaultChecked,
    )

    onCleanup(unregister)
  })

  createEffect(() => {
    item.setAnswerDefault(answerId, Boolean(options.defaultChecked))
  })

  createEffect(() => {
    const element = inputElement()

    if (!element) {
      return
    }

    const unregister = item.registerAnswerControl({
      disabled: disabled(),
      element,
      id: answerId,
      ownDisabled: Boolean(options.disabled),
      type: "choice",
      value: options.value,
    })

    onCleanup(unregister)
  })

  createEffect(() => {
    if (!controlled()) {
      return
    }

    item.resetVersion()
    item.syncControlledAnswerSelection(
      answerId,
      Boolean(options.checked),
    )
  })

  createEffect(() => {
    const element = inputElement()

    if (!element) {
      return
    }

    element.defaultChecked = controlled()
      ? Boolean(options.checked)
      : Boolean(options.defaultChecked)

    if (item.resetVersion() > 0) {
      element.checked = checked()
    }
  })

  const inputProps: QuestionnaireChoiceInputBindings = {
    get "aria-invalid"() {
      return item.invalid() || undefined
    },
    get "aria-keyshortcuts"() {
      return getAnswerKeyShortcuts(shortcut(), !disabled() && checked())
    },
    get checked() {
      return checked()
    },
    get "data-checked"() {
      return checked() ? "" : undefined
    },
    get "data-unchecked"() {
      return checked() ? undefined : ""
    },
    get disabled() {
      return disabled()
    },
    get id() {
      return answerId
    },
    get name() {
      return item.status() === "skipped" ? undefined : item.name()
    },
    onChange: handleChange,
    ref: (element) => setInputElement(element),
    get required() {
      return item.required() && !item.multiple() && !item.hasInputAnswer()
    },
    get type() {
      return type()
    },
    value: options.value,
  }
  const state: QuestionnaireChoiceState = {
    checked,
    disabled,
    invalid: item.invalid,
    shortcut,
    type,
  }

  return {
    context: { inputProps, state } satisfies QuestionnaireChoiceContextValue,
    inputProps,
    state,
  }
}

export function createQuestionnaireInput(
  options: QuestionnaireInputOptions,
) {
  const item = useQuestionnaireItemContext("Questionnaire.Input")
  const answerId = createUniqueId()
  const [inputElement, setInputElement] =
    createSignal<HTMLInputElement | null>(null)
  const initialDefaultFilled = hasInputValue(options.defaultValue)
  const controlled = () => options.value !== undefined
  const defaultFilled = () => hasInputValue(options.defaultValue)
  const controlledFilled = () => hasInputValue(options.value)
  const [uncontrolledFilled, setUncontrolledFilled] = createSignal(
    initialDefaultFilled,
  )
  const disabled = () => item.disabled() || Boolean(options.disabled)
  const filled = () => (controlled() ? controlledFilled() : uncontrolledFilled())
  const selected = () => item.selectedAnswerIds().includes(answerId)

  function handleChange(event: InputChangeEvent) {
    invokeInputChangeHandler(options.onChange, event)

    if (event.defaultPrevented) {
      return
    }

    const nextFilled = event.currentTarget.value.trim().length > 0

    if (controlled()) {
      const value = options.value
      event.currentTarget.value =
        value === undefined || value === null ? "" : String(value)
      return
    }

    setUncontrolledFilled(nextFilled)
    item.setAnswerSelectionFromInteraction(answerId, nextFilled)
  }

  function setElement(element: HTMLInputElement) {
    setInputElement(element)

    const ref = options.ref

    if (typeof ref === "function") {
      ref(element)
    }
  }

  createEffect(() => {
    const unregister = item.registerAnswerSelection(
      answerId,
      initialDefaultFilled,
    )

    onCleanup(unregister)
  })

  createEffect(() => {
    item.setAnswerDefault(answerId, defaultFilled())
  })

  createEffect(() => {
    const element = inputElement()

    if (!element) {
      return
    }

    const unregister = item.registerAnswerControl({
      disabled: disabled(),
      element,
      id: answerId,
      type: "input",
    })

    onCleanup(unregister)
  })

  createEffect(() => {
    if (controlled()) {
      item.syncControlledAnswerSelection(answerId, controlledFilled())
      return
    }

    if (item.resetVersion() > 0) {
      setUncontrolledFilled(defaultFilled())
    }
  })

  createEffect(() => {
    const element = inputElement()

    if (!element) {
      return
    }

    if (controlled()) {
      const value = options.value

      element.defaultValue =
        value === undefined || value === null ? "" : String(value)
      return
    }

    const defaultValue = options.defaultValue

    element.defaultValue =
      defaultValue === undefined || defaultValue === null
        ? ""
        : String(defaultValue)
  })

  const inputProps: QuestionnaireInputBindings = {
    get "aria-invalid"() {
      return item.invalid() || undefined
    },
    get "aria-keyshortcuts"() {
      return getAnswerKeyShortcuts(
        null,
        !disabled() && filled() && selected(),
      )
    },
    get "data-disabled"() {
      return disabled() ? "" : undefined
    },
    get "data-empty"() {
      return filled() ? undefined : ""
    },
    get "data-filled"() {
      return filled() ? "" : undefined
    },
    get "data-invalid"() {
      return item.invalid() ? "" : undefined
    },
    get disabled() {
      return disabled()
    },
    get form() {
      return selected() ? undefined : ""
    },
    get id() {
      return answerId
    },
    get name() {
      return selected() ? item.name() : undefined
    },
    onInput: handleChange,
    ref: setElement,
    get type() {
      return options.type ?? "text"
    },
    get value() {
      return controlled() ? options.value : undefined
    },
  }
  const state: QuestionnaireInputState = {
    disabled,
    filled,
    invalid: item.invalid,
  }

  return { inputProps, state }
}

export { QuestionnaireChoiceContext, QuestionnaireContext, QuestionnaireItemContext }
