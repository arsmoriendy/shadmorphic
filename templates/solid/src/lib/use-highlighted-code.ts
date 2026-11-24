import type { Accessor, JSX } from "solid-js"
import { createEffect, createMemo, createSignal, onCleanup } from "solid-js"
import type { GrammarState } from "shiki/core"
import { loadHighlighter } from "#/lib/highlighter"

export type HighlightedLine = JSX.Element[] | string

type Highlighter = Awaited<ReturnType<typeof loadHighlighter>>

export function useHighlightedCode(
  value: Accessor<string>,
  language: Accessor<string>
): Accessor<HighlightedLine[]> {
  // A trailing newline would render as an extra empty line.
  const code = () => {
    const text = value()

    return text.endsWith("\n") ? text.slice(0, -1) : text
  }

  const [loaded, setLoaded] = createSignal<{
    language: string
    highlighter: Highlighter
  } | null>(null)

  const highlighter = () => {
    const current = loaded()

    if (!current || current.language !== language()) {
      return null
    }

    return current.highlighter
  }

  createEffect(() => {
    const next = language()
    let cancelled = false

    loadHighlighter(next)
      .then((result) => {
        if (!cancelled) {
          setLoaded({ language: next, highlighter: result })
        }
      })
      .catch(() => {})

    onCleanup(() => {
      cancelled = true
    })
  })

  // The complete lines, highlighted. While the code streams, only the new
  // lines are tokenized, starting from the grammar state of the last one.
  const cache: {
    highlighter: Highlighter
    text: string
    lines: HighlightedLine[]
    state?: GrammarState
  } = { highlighter: null, text: "", lines: [] }

  return createMemo(() => {
    const text = code()
    const current = highlighter()

    if (!current) {
      return text.split("\n")
    }

    if (cache.highlighter !== current || !text.startsWith(cache.text)) {
      cache.highlighter = current
      cache.text = ""
      cache.lines = []
      cache.state = undefined
    }

    const end = text.lastIndexOf("\n") + 1

    if (end > cache.text.length) {
      const result = current.highlight(
        text.slice(cache.text.length, end - 1),
        cache.state
      )

      cache.text = text.slice(0, end)
      cache.lines = [...cache.lines, ...result.lines]
      cache.state = result.state
    }

    // The last line is still being written, so it is tokenized every time.
    const tail = text.slice(end)

    return [...cache.lines, current.highlight(tail, cache.state).lines[0]]
  })
}
