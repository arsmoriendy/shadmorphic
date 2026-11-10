import { JSX } from "solid-js"

export default function LightDarkShowcase(props: { children?: JSX.Element }) {
  return (
    <div>
      <div class="bg-bg p-2 text-fg">{props.children}</div>
      <div class="dark bg-bg p-2 text-fg">{props.children}</div>
    </div>
  )
}
