import { ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import {
  children,
  ComponentProps,
  createEffect,
  createSignal,
  For,
  JSX,
  onCleanup,
  Show,
  splitProps,
} from "solid-js"
import { Button, ButtonProps } from "#/components/ui/button"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const codeBlockCva = defineCvaConfig({
  variants: {
    variant: {
      default: "border border-input text-fg has-[>[data-slot=code-block-content]:focus-visible]:border-ring dark:bg-input/30",
      destructive: "border border-destructive/30 text-destructive dark:border-destructive/40",
    },
  },
  defaultVariants: { variant: "default" },
})

export const codeBlockVariants = cva("group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg text-sm has-[>[data-slot=code-block-content]:focus-visible]:ring-3 has-[>[data-slot=code-block-content]:focus-visible]:ring-ring/50 data-[size=sm]:text-xs", codeBlockCva)

export type CodeBlockVariants = VariantProps<typeof codeBlockVariants>

export type CodeBlockProps = ComponentProps<typeof ark.div> &
  CodeBlockVariants & {
    size?: "default" | "sm"
  }

export function CodeBlock(props: CodeBlockProps) {
  const [lprops, rprops] = splitProps(props, ["class", "size", "variant"])

  return (
    <ark.div
      data-slot="code-block"
      data-variant={lprops.variant ?? "default"}
      data-size={lprops.size ?? "default"}
      class={cm(codeBlockVariants({ variant: lprops.variant }), lprops.class)}
      {...rprops}
    />
  )
}

export type CodeBlockHeaderProps = ComponentProps<typeof ark.div>

export function CodeBlockHeader(props: CodeBlockHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="code-block-header"
      class={cm("flex min-w-0 shrink-0 items-center gap-2 px-3 pt-3 text-muted-fg group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pt-2.5 group-data-[variant=destructive]/code-block:text-destructive *:has-[>[data-slot=code-block-title]]:min-w-0", lprops.class)}
      {...rprops}
    />
  )
}

export type CodeBlockTitleProps = ComponentProps<typeof ark.div>

export function CodeBlockTitle(props: CodeBlockTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="code-block-title"
      class={cm("min-w-0 truncate font-sans text-sm font-medium text-fg group-data-[size=sm]/code-block:text-xs group-data-[variant=destructive]/code-block:text-destructive [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-middle [&_svg:not([class*='size-'])]:size-3.5 *:[svg]:me-1.5", lprops.class)}
      {...rprops}
    />
  )
}

export type CodeBlockActionsProps = ComponentProps<typeof ark.div>

export function CodeBlockActions(props: CodeBlockActionsProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="code-block-actions"
      class={cm("-my-1 ms-auto -me-1.5 flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:end-2 [[data-slot=code-block]>&]:top-2 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:m-0 [[data-slot=code-block]>&]:opacity-0 [[data-slot=code-block]>&]:transition-opacity [[data-slot=code-block]>&]:group-focus-within/code-block:opacity-100 [[data-slot=code-block]>&]:group-hover/code-block:opacity-100 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:end-1.5 group-data-[size=sm]/code-block:[[data-slot=code-block]>&]:top-1.5 [[data-slot=code-block]>&]:pointer-coarse:opacity-100 [[data-slot=code-block]>&]:*:[button]:bg-bg [[data-slot=code-block]>&]:*:[button]:ring-1 [[data-slot=code-block]>&]:*:[button]:ring-fg/10", lprops.class)}
      {...rprops}
    />
  )
}

type CodeBlockCopyButtonClick = JSX.EventHandlerUnion<
  HTMLButtonElement,
  MouseEvent
>
type CodeBlockCopyButtonEvent = MouseEvent & {
  currentTarget: HTMLButtonElement
  target: Element
}

function callClickHandler(
  handler: CodeBlockCopyButtonClick | undefined,
  event: CodeBlockCopyButtonEvent
) {
  if (typeof handler === "function") {
    handler(event)
  } else if (handler) {
    handler[0](handler[1], event)
  }
}

export type CodeBlockCopyButtonProps = ButtonProps & { value: string }

export function CodeBlockCopyButton(props: CodeBlockCopyButtonProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "onClick",
    "scheme",
    "size",
    "value",
  ])
  const [copied, setCopied] = createSignal(false)

  createEffect(() => {
    if (!copied()) {
      return
    }

    const timeout = setTimeout(() => setCopied(false), 2000)
    onCleanup(() => clearTimeout(timeout))
  })

  const handleClick = (event: CodeBlockCopyButtonEvent) => {
    callClickHandler(lprops.onClick, event)
    navigator.clipboard
      .writeText(lprops.value)
      .then(() => setCopied(true))
      .catch(() => {})
  }

  return (
    <>
      <Button
        data-slot="code-block-copy-button"
        data-copied={copied() || undefined}
        scheme={lprops.scheme ?? "ghost"}
        size={lprops.size ?? "icon-xs"}
        aria-label={copied() ? "Copied" : "Copy"}
        class={lprops.class}
        onClick={handleClick}
        {...rprops}
      >
        <Show when={copied()} fallback={<CopyIcon />}>
          <CheckIcon />
        </Show>
      </Button>
      <span aria-live="polite" class="sr-only">
        {copied() ? "Copied" : ""}
      </span>
    </>
  )
}

export type CodeBlockContentProps = ComponentProps<typeof ark.pre> & {
  wrap?: boolean
  lineNumbers?: boolean
  startLine?: number
}

export function CodeBlockContent(props: CodeBlockContentProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "lineNumbers",
    "startLine",
    "style",
    "wrap",
  ])
  const resolvedChildren = children(() => lprops.children)

  const style = () => {
    const reset = `line ${(lprops.startLine ?? 1) - 1}`
    const callerStyle = lprops.style

    if (typeof callerStyle === "string") {
      return `counter-reset: ${reset}; ${callerStyle}`
    }

    return { "counter-reset": reset, ...callerStyle }
  }

  const content = () => {
    const value = resolvedChildren()

    if (!lprops.lineNumbers || typeof value !== "string") {
      return value
    }

    return (
      <For each={value.replace(/\n$/, "").split("\n")}>
        {(line) => <CodeBlockLine>{line}</CodeBlockLine>}
      </For>
    )
  }

  return (
    <ark.pre
      data-slot="code-block-content"
      data-wrap={lprops.wrap || undefined}
      data-numbered={lprops.lineNumbers || undefined}
      dir="ltr"
      tabIndex={0}
      style={style()}
      class={cm("min-h-0 min-w-0 scroll-fade-x scrollbar-thin overflow-auto px-3 py-3 text-start font-mono leading-relaxed outline-none group-has-data-[slot=code-block-footer]/code-block:pb-2 group-has-data-[slot=code-block-header]/code-block:pt-2 group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:py-2.5 group-data-[size=sm]/code-block:group-has-data-[slot=code-block-header]/code-block:pt-1.5 data-wrap:scroll-fade-y data-wrap:wrap-break-word data-wrap:whitespace-pre-wrap", lprops.class)}
      {...rprops}
    >
      <ark.code
        data-slot="code-block-code"
        class="grid min-h-lh min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0"
      >
        {content()}
      </ark.code>
    </ark.pre>
  )
}

const codeBlockLineCva = defineCvaConfig({
  variants: {
    variant: {
      default: "",
      added: "bg-muted after:content-['+']",
      removed: "bg-destructive/10 after:text-destructive after:content-['−']",
      highlighted: "bg-muted",
    },
  },
  defaultVariants: { variant: "default" },
})

export const codeBlockLineVariants = cva(
  "relative -mx-3 block min-h-lh px-3 group-data-[size=sm]/code-block:-mx-2.5 group-data-[size=sm]/code-block:px-2.5 before:min-w-6 before:text-end before:text-muted-fg after:absolute after:start-1 after:top-0 after:text-muted-fg after:select-none in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-3 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:before:select-none in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
  codeBlockLineCva
)

export type CodeBlockLineVariants = VariantProps<typeof codeBlockLineVariants>

export type CodeBlockLineProps = ComponentProps<typeof ark.span> &
  CodeBlockLineVariants

export function CodeBlockLine(props: CodeBlockLineProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class", "variant"])
  const resolvedChildren = children(() => lprops.children)

  const isEmpty = () => {
    const value = resolvedChildren()

    return (
      value === undefined ||
      value === null ||
      value === "" ||
      (Array.isArray(value) && value.length === 0)
    )
  }

  return (
    <ark.span
      data-slot="code-block-line"
      data-variant={lprops.variant ?? "default"}
      class={cm(
        codeBlockLineVariants({ variant: lprops.variant }),
        lprops.class
      )}
      {...rprops}
    >
      <ark.span
        data-slot="code-block-line-content"
        class="min-w-0"
      >
        <Show when={!isEmpty()} fallback={"\n"}>
          {resolvedChildren()}
        </Show>
      </ark.span>
    </ark.span>
  )
}

export type CodeBlockFooterProps = ComponentProps<typeof ark.div>

export function CodeBlockFooter(props: CodeBlockFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="code-block-footer"
      class={cm("flex min-w-0 shrink-0 items-center gap-2 px-3 pb-3 text-muted-fg group-data-[size=sm]/code-block:px-2.5 group-data-[size=sm]/code-block:pb-2.5", lprops.class)}
      {...rprops}
    />
  )
}

function CopyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}
