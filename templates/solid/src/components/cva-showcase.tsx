import { CvaConfig, CvaVariantProps } from "#/utils/cva-types"
import { ComponentProps, For, JSX, Show } from "solid-js"

export function CvaShowcase<T>({
  config,
  component,
}: {
  config: CvaConfig<T>
  component: (props: CvaVariantProps<T>) => JSX.Element
}) {
  const variants = config.variants ?? {}
  const hasMorph = Boolean(config.variants?.morph)
  const variantKeys = Object.keys(variants).filter(
    (vk) => vk !== "morph"
  ) as (keyof typeof variants)[]

  return (
    <table
      class="border-collapse [&_td,&_th]:border [&_td,&_th]:border-border
        [&_td,&_th]:px-2 [&_td,&_th]:py-1"
    >
      <thead>
        <tr>
          <th colspan={2}>Variant keys</th>
          <th>Variant values</th>
        </tr>
      </thead>
      <tbody>
        <For each={variantKeys}>
          {(vk) => (
            <>
              <tr>
                <td rowspan={hasMorph ? 2 : 1}>
                  <code>{vk}</code>
                </td>
                <td>
                  <code>flat</code>
                </td>
                <td>
                  <div class="flex gap-2">
                    <For each={Object.keys(variants[vk])}>
                      {(vv) => (
                        <div class="inline-flex flex-col items-center gap-1.5">
                          {component({
                            [vk]: vv,
                          } as ComponentProps<typeof component>)}
                          <code class="bg-muted px-1 text-xs text-muted-fg">
                            {vv}
                          </code>
                        </div>
                      )}
                    </For>
                  </div>
                </td>
              </tr>
              <Show when={hasMorph}>
                <tr>
                  <td>
                    <code>morph</code>
                  </td>
                  <td>
                    <div class="flex gap-2">
                      <For each={Object.keys(variants[vk])}>
                        {(vv) => (
                          <div
                            class="inline-flex flex-col items-center gap-1.5"
                          >
                            {component({
                              [vk]: vv,
                              /// @ts-ignore
                              morph: true,
                            })}
                            <code class="bg-muted px-1 text-xs text-muted-fg">
                              {vv}
                            </code>
                          </div>
                        )}
                      </For>
                    </div>
                  </td>
                </tr>
              </Show>
            </>
          )}
        </For>
      </tbody>
    </table>
  )
}
