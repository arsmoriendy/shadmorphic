import { For } from "solid-js"
import { CvaShowcase } from "#/components/cva-showcase"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  codeBlockCva,
} from "#/components/ui/code-block"
import type { CodeBlockVariants } from "#/components/ui/code-block"
import { useHighlightedCode } from "#/lib/use-highlighted-code"

const greetingCode = `export function Hello() {
  return <p>Hello, world</p>
}
`

const buttonCode = `import { Button } from "@/components/ui/button"

export function SaveButton() {
  return (
    <Button scheme="primary" size="sm">
      Save changes
    </Button>
  )
}
`

const longLineCode = `export const Panel = () => <section class="mx-auto flex w-full max-w-3xl flex-col gap-6 rounded-xl border p-6 shadow-sm">{children}</section>
`

const diffLines = [
  { variant: "default", text: "const total = items.length" },
  { variant: "removed", text: "const stale = total - 1" },
  { variant: "added", text: "const saved = total * discount" },
  { variant: "highlighted", text: "return saved" },
] as const

const diffText = diffLines.map((line) => line.text).join("\n")

type HighlightedCodeBlockProps = {
  variant?: CodeBlockVariants["variant"]
  size?: "default" | "sm"
  title: string
  code: string
  language: string
  startLine?: number
  wrap?: boolean
  class?: string
}

function HighlightedCodeBlock(props: HighlightedCodeBlockProps) {
  const lines = useHighlightedCode(
    () => props.code,
    () => props.language
  )

  return (
    <CodeBlock variant={props.variant} size={props.size} class={props.class}>
      <CodeBlockHeader>
        <CodeBlockTitle>{props.title}</CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton value={props.code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        lineNumbers
        startLine={props.startLine}
        wrap={props.wrap}
      >
        <For each={lines()}>
          {(line) => <CodeBlockLine>{line}</CodeBlockLine>}
        </For>
      </CodeBlockContent>
      <CodeBlockFooter>
        <span class="truncate">{props.language}</span>
      </CodeBlockFooter>
    </CodeBlock>
  )
}

export default function CodeBlockShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants</h2>
        <CvaShowcase
          config={codeBlockCva}
          component={(props) => (
            <HighlightedCodeBlock
              {...props}
              title="hello.tsx"
              code={greetingCode}
              language="tsx"
            />
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Line numbers</h2>
        <HighlightedCodeBlock
          title="save-button.tsx"
          code={buttonCode}
          language="tsx"
          startLine={42}
          class="max-w-md"
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Line variants</h2>
        <CodeBlock class="max-w-md">
          <CodeBlockHeader>
            <CodeBlockTitle>price.ts</CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value={diffText} />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent lineNumbers startLine={12}>
            <For each={diffLines}>
              {(line) => (
                <CodeBlockLine variant={line.variant}>
                  {line.text}
                </CodeBlockLine>
              )}
            </For>
            <CodeBlockLine />
          </CodeBlockContent>
        </CodeBlock>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapped</h2>
        <HighlightedCodeBlock
          title="panel.tsx"
          code={longLineCode}
          language="tsx"
          wrap
          class="max-w-sm"
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Small</h2>
        <HighlightedCodeBlock
          size="sm"
          title="button.tsx"
          code={buttonCode}
          language="tsx"
          class="max-w-md"
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Overlay actions</h2>
        <CodeBlock class="max-w-md">
          <CodeBlockContent>
            <CodeBlockLine>const answer = 42</CodeBlockLine>
          </CodeBlockContent>
          <CodeBlockActions>
            <CodeBlockCopyButton value="const answer = 42" />
          </CodeBlockActions>
        </CodeBlock>
      </section>
    </div>
  )
}
