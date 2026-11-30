import { ark } from "@ark-ui/solid"
import {
  children,
  ComponentProps,
  createUniqueId,
  JSX,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js"
import {
  Button,
  buttonVariants,
  type ButtonProps,
} from "#/components/ui/button"
import {
  createQuestionnaireChoice,
  createQuestionnaireInput,
  createQuestionnaireItem,
  createQuestionnaireRoot,
  invokeEventHandler,
  QuestionnaireChoiceContext,
  QuestionnaireContext,
  QuestionnaireItemContext,
  useQuestionnaireChoiceContext,
  useQuestionnaireItemContext,
  useQuestionnaireContext,
  type QuestionnaireInputType,
  type QuestionnaireItemDefinition,
  type QuestionnaireItemStatus,
  type QuestionnaireShortcutMode,
} from "#/lib/questionnaire"
import { cm } from "#/utils/cm"

export type QuestionnaireProps = Omit<
  ComponentProps<typeof ark.form>,
  "defaultValue" | "value"
> & {
  defaultItem?: string
  item?: string
  items?: readonly QuestionnaireItemDefinition[]
  onItemChange?: (item: string) => void
  shortcuts?: QuestionnaireShortcutMode
}

function Questionnaire(props: QuestionnaireProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "defaultItem",
    "item",
    "items",
    "noValidate",
    "onItemChange",
    "onKeyDown",
    "onReset",
    "onSubmit",
    "ref",
    "shortcuts",
  ])
  const questionnaire = createQuestionnaireRoot(lprops)
  const state = questionnaire.state

  return (
    <QuestionnaireContext.Provider value={questionnaire.context}>
      <ark.form
        data-slot="questionnaire"
        data-current={state.current()}
        data-total={state.total()}
        data-first={state.first() ? "" : undefined}
        data-last={state.last() ? "" : undefined}
        data-shortcuts={lprops.shortcuts}
        noValidate={lprops.noValidate !== false}
        onKeyDown={lprops.onKeyDown ?? questionnaire.handleKeyDown}
        onReset={questionnaire.handleReset}
        onSubmit={questionnaire.handleSubmit}
        ref={(element: HTMLFormElement) => {
          questionnaire.setElement(element)

          const ref = lprops.ref

          if (typeof ref === "function") {
            ref(element)
          }
        }}
        class={cm("flex w-full min-w-0 flex-col gap-4", lprops.class)}
        {...rprops}
      >
        {lprops.children}
      </ark.form>
    </QuestionnaireContext.Provider>
  )
}

export type QuestionnaireProgressProps = ComponentProps<typeof ark.div>

function QuestionnaireProgress(props: QuestionnaireProgressProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])
  const questionnaire = useQuestionnaireContext("Questionnaire.Progress")
  const content = children(() => lprops.children)
  const label = () => {
    const total = questionnaire.total()

    return total ? `Question ${questionnaire.current()} of ${total}` : undefined
  }

  return (
    <ark.div
      data-slot="questionnaire-progress"
      data-current={questionnaire.current()}
      data-total={questionnaire.total()}
      data-first={questionnaire.first() ? "" : undefined}
      data-last={questionnaire.last() ? "" : undefined}
      aria-label="Questionnaire progress"
      aria-live="polite"
      aria-valuemax={questionnaire.total() || undefined}
      aria-valuemin={questionnaire.total() ? 1 : undefined}
      aria-valuenow={
        questionnaire.total() ? questionnaire.current() : undefined
      }
      aria-valuetext={label()}
      role="progressbar"
      class={cm("min-h-[1lh] w-fit min-w-[14ch] text-xs font-medium text-muted-fg tabular-nums", lprops.class)}
      {...rprops}
    >
      {content() ?? label()}
    </ark.div>
  )
}

export type QuestionnaireItemProps = Omit<
  ComponentProps<typeof ark.fieldset>,
  "name" | "value"
> & {
  invalid?: boolean
  multiple?: boolean
  name: string
  onStatusChange?: (status: QuestionnaireItemStatus) => void
  required?: boolean
}

function QuestionnaireItem(props: QuestionnaireItemProps) {
  const [lprops, rprops] = splitProps(props, [
    "aria-describedby",
    "aria-keyshortcuts",
    "children",
    "class",
    "disabled",
    "invalid",
    "multiple",
    "name",
    "onStatusChange",
    "ref",
    "required",
  ])
  const item = createQuestionnaireItem(lprops)
  const state = item.state

  return (
    <QuestionnaireItemContext.Provider value={item.context}>
      <ark.fieldset
        data-slot="questionnaire-item"
        data-active={state.active() ? "" : undefined}
        data-status={state.status()}
        data-required={state.required() ? "" : undefined}
        data-multiple={state.multiple() ? "" : undefined}
        data-disabled={state.disabled() ? "" : undefined}
        data-invalid={state.invalid() ? "" : undefined}
        aria-describedby={item.describedBy()}
        aria-invalid={state.invalid() || undefined}
        aria-keyshortcuts={item.keyShortcuts()}
        disabled={state.disabled()}
        hidden={!state.active()}
        inert={!state.active()}
        tabIndex={-1}
        ref={(element: HTMLFieldSetElement) => {
          item.setElement(element)

          const ref = lprops.ref

          if (typeof ref === "function") {
            ref(element)
          }
        }}
        class={cm("flex min-w-0 flex-col gap-4 border-0 p-0 outline-none", lprops.class)}
        {...rprops}
      >
        {lprops.children}
      </ark.fieldset>
    </QuestionnaireItemContext.Provider>
  )
}

export type QuestionnaireTitleProps = ComponentProps<typeof ark.legend>

function QuestionnaireTitle(props: QuestionnaireTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  useQuestionnaireItemContext("Questionnaire.Title")

  return (
    <ark.legend
      data-slot="questionnaire-title"
      class={cm("font-heading text-base leading-snug font-medium text-pretty [&:not(:has(~[data-slot=questionnaire-description]))]:mb-4", lprops.class)}
      {...rprops}
    />
  )
}

export type QuestionnaireDescriptionProps = ComponentProps<typeof ark.p>

function QuestionnaireDescription(props: QuestionnaireDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class", "id"])
  const item = useQuestionnaireItemContext("Questionnaire.Description")
  const generatedId = createUniqueId()
  const descriptionId = () => lprops.id ?? generatedId

  onMount(() => onCleanup(item.registerDescription(descriptionId())))

  return (
    <ark.p
      data-slot="questionnaire-description"
      id={descriptionId()}
      class={cm("text-sm text-pretty text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type QuestionnaireChoicesProps = ComponentProps<typeof ark.div>

function QuestionnaireChoices(props: QuestionnaireChoicesProps) {
  const [lprops, rprops] = splitProps(props, ["class"])
  const item = useQuestionnaireItemContext("Questionnaire.Choices")

  return (
    <ark.div
      data-slot="questionnaire-choices"
      data-shortcuts={item.shortcuts() ?? undefined}
      class={cm("group/questionnaire-choices grid min-w-0 gap-2", lprops.class)}
      {...rprops}
    />
  )
}

export type QuestionnaireChoiceProps = Omit<
  ComponentProps<typeof ark.label>,
  "onChange"
> & {
  checked?: boolean
  defaultChecked?: boolean
  disabled?: boolean
  onChange?: JSX.ChangeEventHandlerUnion<HTMLInputElement, Event>
  value: string
}

function QuestionnaireChoice(props: QuestionnaireChoiceProps) {
  const [lprops, rprops] = splitProps(props, [
    "checked",
    "children",
    "class",
    "defaultChecked",
    "disabled",
    "onChange",
    "value",
  ])
  const choice = createQuestionnaireChoice(lprops)
  const state = choice.state

  return (
    <QuestionnaireChoiceContext.Provider value={choice.context}>
      <ark.label
        data-slot="questionnaire-choice"
        data-type={state.type()}
        data-checked={state.checked() ? "" : undefined}
        data-unchecked={state.checked() ? undefined : ""}
        data-disabled={state.disabled() ? "" : undefined}
        data-invalid={state.invalid() ? "" : undefined}
        data-shortcut={state.shortcut() ?? undefined}
        class={cm("group/questionnaire-choice relative flex min-h-11 cursor-pointer items-start gap-2.5 rounded-lg border border-input bg-transparent px-3 py-2.5 text-start text-sm transition-colors outline-none select-none hover:bg-muted/50 has-[>input:focus-visible]:border-ring has-[>input:focus-visible]:ring-3 has-[>input:focus-visible]:ring-ring/50 data-invalid:border-destructive dark:bg-input/20 data-checked:border-primary/40 data-checked:bg-muted dark:data-checked:bg-muted data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50", lprops.class)}
        {...rprops}
      >
        <QuestionnaireChoiceInput />
        <QuestionnaireChoiceIndicator />
        <QuestionnaireChoiceLabel>{lprops.children}</QuestionnaireChoiceLabel>
        <QuestionnaireChoiceShortcut />
      </ark.label>
    </QuestionnaireChoiceContext.Provider>
  )
}

function QuestionnaireChoiceInput() {
  const choice = useQuestionnaireChoiceContext("Questionnaire.ChoiceInput")

  return (
    <ark.input
      data-slot="questionnaire-choice-input"
      class="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      {...choice.inputProps}
    />
  )
}

function QuestionnaireChoiceIndicator() {
  return (
    <ark.span
      aria-hidden="true"
      data-slot="questionnaire-choice-indicator"
      class="pointer-events-none relative flex size-4 shrink-0 translate-y-[--spacing(0.45)] items-center justify-center rounded-[4px] border border-input group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:border-primary group-data-checked/questionnaire-choice:bg-primary group-data-checked/questionnaire-choice:text-primary-fg dark:bg-input/30 dark:group-data-checked/questionnaire-choice:bg-primary"
    >
      <ark.span
        data-slot="questionnaire-choice-indicator-dot"
        class="hidden size-2 rounded-full bg-primary-fg group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
      />
      <CheckIcon />
    </ark.span>
  )
}

function CheckIcon() {
  return (
    <svg
      data-slot="questionnaire-choice-indicator-check"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class="hidden size-3.5 group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:block"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

function QuestionnaireChoiceLabel(props: { children?: JSX.Element }) {
  useQuestionnaireChoiceContext("Questionnaire.ChoiceLabel")

  return (
    <ark.span
      data-slot="questionnaire-choice-label"
      class="flex min-w-0 flex-1 flex-col gap-0.5 leading-snug"
    >
      {props.children}
    </ark.span>
  )
}

function QuestionnaireChoiceShortcut(props: { children?: JSX.Element }) {
  const choice = useQuestionnaireChoiceContext("Questionnaire.ChoiceShortcut")

  return (
    <ark.span
      aria-hidden="true"
      data-slot="questionnaire-choice-shortcut"
      hidden={choice.state.shortcut() === null}
      class="pointer-events-none ms-auto hidden size-5 shrink-0 translate-y-[--spacing(0.45)] items-center justify-center rounded-md border border-input bg-bg font-mono text-[0.625rem] leading-none font-medium text-muted-fg group-has-data-[slot=questionnaire-choice-description]/questionnaire-choice:translate-y-0.5 group-data-[shortcut]/questionnaire-choice:inline-flex"
    >
      {props.children ?? choice.state.shortcut()}
    </ark.span>
  )
}

export type QuestionnaireChoiceDescriptionProps = ComponentProps<
  typeof ark.span
>

function QuestionnaireChoiceDescription(
  props: QuestionnaireChoiceDescriptionProps
) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.span
      data-slot="questionnaire-choice-description"
      class={cm("text-muted-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type QuestionnaireInputProps = Omit<
  ComponentProps<typeof ark.input>,
  "form" | "name" | "type"
> & {
  defaultValue?: string | number | string[]
  type?: QuestionnaireInputType
  value?: string | number | string[]
}

function QuestionnaireInput(props: QuestionnaireInputProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "defaultValue",
    "disabled",
    "onChange",
    "ref",
    "type",
    "value",
  ])
  const field = createQuestionnaireInput(lprops)

  return (
    <ark.div
      data-slot="questionnaire-input-wrapper"
      class="group/questionnaire-input relative w-full min-w-0"
    >
      <ark.input
        data-slot="questionnaire-input"
        class={cm("h-8 min-h-11 w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-[color,box-shadow,background-color] outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50 data-[invalid]:border-destructive data-[invalid]:ring-3 data-[invalid]:ring-destructive/20 sm:min-h-0 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:data-[invalid]:border-destructive/50 dark:data-[invalid]:ring-destructive/40 selection:bg-primary selection:text-primary-fg placeholder:text-muted-fg", lprops.class)}
        {...field.inputProps}
        {...rprops}
      />
    </ark.div>
  )
}

export type QuestionnaireErrorProps = ComponentProps<typeof ark.p>

function QuestionnaireError(props: QuestionnaireErrorProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "id"])
  const item = useQuestionnaireItemContext("Questionnaire.Error")
  const generatedId = createUniqueId()
  const errorId = () => lprops.id ?? generatedId
  const content = children(() => lprops.children)
  const message = () =>
    content() ??
    (item.required()
      ? "Choose an answer to continue."
      : "Choose an answer or skip this question.")

  onMount(() => onCleanup(item.registerError(errorId())))

  return (
    <ark.p
      data-slot="questionnaire-error"
      data-invalid={item.invalid() ? "" : undefined}
      hidden={!item.invalid()}
      id={errorId()}
      role={item.invalid() ? "alert" : undefined}
      class={cm("mt-2 text-sm text-destructive", lprops.class)}
      {...rprops}
    >
      {message()}
    </ark.p>
  )
}

export type QuestionnaireActionsProps = ComponentProps<typeof ark.div>

function QuestionnaireActions(props: QuestionnaireActionsProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="questionnaire-actions"
      class={cm("grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 sm:min-h-8", lprops.class)}
      {...rprops}
    />
  )
}

type QuestionnaireNavigationButtonProps = Omit<ButtonProps, "morph"> & {
  defaultLabel: string
  defaultScheme: "outline" | "primary"
  defaultType: "button" | "submit"
  layoutClass: string
  onAction: () => void
  shortcut?: "Enter"
  slot: string
  status: QuestionnaireItemStatus | null
  visible: boolean
}

function QuestionnaireNavigationButton(
  props: QuestionnaireNavigationButtonProps
) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "defaultLabel",
    "defaultScheme",
    "defaultType",
    "disabled",
    "layoutClass",
    "onAction",
    "onClick",
    "scheme",
    "shortcut",
    "size",
    "slot",
    "status",
    "tabIndex",
    "type",
    "visible",
  ])
  const visible = () => lprops.visible
  const disabled = () => Boolean(lprops.disabled)
  const shortcut = () =>
    visible() && !disabled() ? (lprops.shortcut ?? null) : null
  const scheme = () => lprops.scheme ?? lprops.defaultScheme
  const size = () => lprops.size ?? "md"
  const type = () => lprops.type ?? lprops.defaultType

  function handleClick(
    event: MouseEvent & {
      currentTarget: HTMLButtonElement
      target: Element
    }
  ) {
    invokeEventHandler(lprops.onClick, event)

    if (!event.defaultPrevented) {
      lprops.onAction()
    }
  }

  return (
    <Button
      data-slot={lprops.slot}
      data-size={size()}
      data-variant={scheme()}
      data-status={lprops.status ?? undefined}
      data-shortcut={shortcut() ?? undefined}
      data-visible={visible() ? "" : undefined}
      data-hidden={visible() ? undefined : ""}
      data-disabled={disabled() ? "" : undefined}
      aria-hidden={!visible() || undefined}
      aria-keyshortcuts={shortcut() ?? undefined}
      disabled={disabled()}
      hidden={!visible()}
      inert={!visible()}
      tabIndex={visible() ? lprops.tabIndex : -1}
      type={type()}
      scheme={scheme()}
      size={size()}
      class={cm(
        buttonVariants({ scheme: scheme(), size: size() }),
        lprops.layoutClass,
        lprops.class
      )}
      onClick={handleClick}
      {...rprops}
    >
      {lprops.children ?? lprops.defaultLabel}
    </Button>
  )
}

export type QuestionnairePreviousProps = Omit<ButtonProps, "morph">

function QuestionnairePrevious(props: QuestionnairePreviousProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])
  const questionnaire = useQuestionnaireContext("Questionnaire.Previous")
  const visible = () => questionnaire.total() > 1 && !questionnaire.first()

  return (
    <QuestionnaireNavigationButton
      {...rprops}
      visible={visible()}
      status={questionnaire.activeItemStatus()}
      onAction={questionnaire.goPrevious}
      slot="questionnaire-previous"
      layoutClass="col-start-1 row-start-1 min-h-11 justify-self-start sm:min-h-0"
      defaultLabel="Previous"
      defaultScheme="outline"
      defaultType="button"
      scheme={lprops.scheme}
      size={lprops.size}
      class={lprops.class}
    >
      {lprops.children}
    </QuestionnaireNavigationButton>
  )
}

export type QuestionnaireSkipProps = Omit<ButtonProps, "morph">

function QuestionnaireSkip(props: QuestionnaireSkipProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])
  const questionnaire = useQuestionnaireContext("Questionnaire.Skip")
  const visible = () => questionnaire.activeItemRequired() === false

  return (
    <QuestionnaireNavigationButton
      {...rprops}
      visible={visible()}
      status={questionnaire.activeItemStatus()}
      onAction={questionnaire.skipCurrent}
      slot="questionnaire-skip"
      layoutClass="col-start-2 row-start-1 min-h-11 justify-self-end sm:min-h-0"
      defaultLabel="Skip"
      defaultScheme="outline"
      defaultType="button"
      scheme={lprops.scheme}
      size={lprops.size}
      class={lprops.class}
    >
      {lprops.children}
    </QuestionnaireNavigationButton>
  )
}

export type QuestionnaireNextProps = Omit<ButtonProps, "morph">

function QuestionnaireNext(props: QuestionnaireNextProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])
  const questionnaire = useQuestionnaireContext("Questionnaire.Next")
  const visible = () => questionnaire.total() > 1 && !questionnaire.last()

  return (
    <QuestionnaireNavigationButton
      {...rprops}
      visible={visible()}
      status={questionnaire.activeItemStatus()}
      shortcut="Enter"
      onAction={questionnaire.goNext}
      slot="questionnaire-next"
      layoutClass="col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0"
      defaultLabel="Next"
      defaultScheme="primary"
      defaultType="button"
      scheme={lprops.scheme}
      size={lprops.size}
      class={lprops.class}
    >
      {lprops.children}
    </QuestionnaireNavigationButton>
  )
}

export type QuestionnaireSubmitProps = Omit<ButtonProps, "morph">

function QuestionnaireSubmit(props: QuestionnaireSubmitProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "scheme",
    "size",
  ])
  const questionnaire = useQuestionnaireContext("Questionnaire.Submit")
  const visible = () => questionnaire.total() > 0 && questionnaire.last()

  return (
    <QuestionnaireNavigationButton
      {...rprops}
      visible={visible()}
      status={questionnaire.activeItemStatus()}
      shortcut="Enter"
      onAction={() => {}}
      slot="questionnaire-submit"
      layoutClass="col-start-3 row-start-1 min-h-11 justify-self-end sm:min-h-0"
      defaultLabel="Submit"
      defaultScheme="primary"
      defaultType="submit"
      scheme={lprops.scheme}
      size={lprops.size}
      class={lprops.class}
    >
      {lprops.children}
    </QuestionnaireNavigationButton>
  )
}

export {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
}
