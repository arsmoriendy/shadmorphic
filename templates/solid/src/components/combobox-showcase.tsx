import { createListCollection } from "@ark-ui/solid"
import { createSignal, For } from "solid-js"
import { Combobox } from "#/components/ui/combobox"

const frameworks = [
  { label: "Next.js", value: "next" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "Nuxt", value: "nuxt" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
]

const collection = createListCollection({ items: frameworks })
const emptyCollection = createListCollection({ items: [] })

function ChipsExample() {
  const [value, setValue] = createSignal<string[]>([])

  return (
    <Combobox
      multiple
      collection={collection}
      value={value()}
      onValueChange={(details) => setValue(details.value)}
      positioning={{ offset: { mainAxis: 4 } }}
    >
      <Combobox.Chips>
        <For each={value()}>
          {(value) => <Combobox.Chip value={value} />}
        </For>
        <Combobox.ChipsInput placeholder="Select frameworks" />
      </Combobox.Chips>
      <Combobox.Content portalled={false} data-chips="true">
        <Combobox.List>
          <For each={frameworks}>
            {(framework) => (
              <Combobox.Item item={framework}>{framework.label}</Combobox.Item>
            )}
          </For>
        </Combobox.List>
      </Combobox.Content>
    </Combobox>
  )
}

export default function ComboboxShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Chips</h2>
        <ChipsExample />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Groups and separator</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <Combobox.Group>
                <Combobox.Label>Frontend</Combobox.Label>
                <For each={frameworks.slice(0, 2)}>
                  {(framework) => (
                    <Combobox.Item item={framework}>
                      {framework.label}
                    </Combobox.Item>
                  )}
                </For>
              </Combobox.Group>
              <Combobox.Separator />
              <Combobox.Group>
                <Combobox.Label>Fullstack</Combobox.Label>
                <For each={frameworks.slice(2)}>
                  {(framework) => (
                    <Combobox.Item item={framework}>
                      {framework.label}
                    </Combobox.Item>
                  )}
                </For>
              </Combobox.Group>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Empty</h2>
        <Combobox
          collection={emptyCollection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Search frameworks" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <Combobox.Empty>No framework found.</Combobox.Empty>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Clear</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input showClear placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Value and trigger</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input showTrigger={false} placeholder="Select a framework">
            <Combobox.Trigger>
              <Combobox.Value />
            </Combobox.Trigger>
          </Combobox.Input>
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Collection</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <Combobox.Collection>
                <For each={frameworks}>
                  {(framework) => (
                    <Combobox.Item item={framework}>
                      {framework.label}
                    </Combobox.Item>
                  )}
                </For>
              </Combobox.Collection>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <Combobox
          collection={collection}
          disabled
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input disabled placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Invalid</h2>
        <Combobox
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input invalid placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Positioning</h2>
        <Combobox
          collection={collection}
          positioning={{ placement: "top-start", offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Atomic root</h2>
        <Combobox.Root
          collection={collection}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <Combobox.Input placeholder="Select a framework" />
          <Combobox.Content portalled={false}>
            <Combobox.List>
              <For each={frameworks}>
                {(framework) => (
                  <Combobox.Item item={framework}>
                    {framework.label}
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Root>
      </section>
    </div>
  )
}
