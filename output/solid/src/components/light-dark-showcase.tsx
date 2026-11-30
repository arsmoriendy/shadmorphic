import { JSX } from "solid-js"

export default function LightDarkShowcase(props: { children?: JSX.Element }) {
  return (
    <div>
      <div class="dark min-h-screen bg-bg p-2 text-fg">{props.children}</div>
      <div class="min-h-screen bg-bg p-2 text-fg">{props.children}</div>
    </div>
  )
}
