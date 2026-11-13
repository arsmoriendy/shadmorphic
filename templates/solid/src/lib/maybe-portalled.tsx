import { ParentProps, Show } from "solid-js"
import { Portal } from "solid-js/web"

export type MaybePortalledProps = ParentProps<{
  /** Renders the content inside a portal. Defaults to `true`. */
  portalled?: boolean
}>

/**
 * Renders `children` in a body portal unless `portalled` is `false`, in which
 * case they render in place. Use this instead of branching on `Show` with a
 * component function, which does not render.
 */
export function MaybePortalled(props: MaybePortalledProps) {
  return (
    <Show when={props.portalled ?? true} fallback={props.children}>
      <Portal>{props.children}</Portal>
    </Show>
  )
}
