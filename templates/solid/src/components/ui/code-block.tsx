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
      default: "<< cm_default_code_block_cva >>",
      destructive: "<< cm_destructive_code_block_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const codeBlockVariants = cva("<< cm_code_block_cva >>", codeBlockCva)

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
      class={cm("<< cm_code_block_header_cva >>", lprops.class)}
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
      class={cm("<< cm_code_block_title_cva >>", lprops.class)}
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
      class={cm("<< cm_code_block_actions_cva >>", lprops.class)}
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
      class={cm("<< cm_code_block_content_cva >>", lprops.class)}
      {...rprops}
    >
      <ark.code
        data-slot="code-block-code"
        class="<< cm_code_block_code_cva >>"
      >
        {content()}
      </ark.code>
    </ark.pre>
  )
}

const codeBlockLineCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_default_code_block_line_cva >>",
      added: "<< cm_added_code_block_line_cva >>",
      removed: "<< cm_removed_code_block_line_cva >>",
      highlighted: "<< cm_highlighted_code_block_line_cva >>",
    },
  },
  defaultVariants: { variant: "default" },
})

export const codeBlockLineVariants = cva(
  "<< cm_code_block_line_cva >>",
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
        class="<< cm_code_block_line_content_cva >>"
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
      class={cm("<< cm_code_block_footer_cva >>", lprops.class)}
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
