"use client"

import { createListCollection } from "@ark-ui/solid"
import { createSignal, For } from "solid-js"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select"

const fruitCollection = createListCollection({
  items: ["Apple", "Banana", "Blueberry", "Grapes", "Pineapple"],
})

const groupedCollection = createListCollection({
  items: [
    { label: "Apple", value: "apple", group: "Fruit" },
    { label: "Banana", value: "banana", group: "Fruit" },
    { label: "Carrot", value: "carrot", group: "Vegetable" },
    { label: "Potato", value: "potato", group: "Vegetable" },
  ],
  groupBy: (item) => item.group,
})

export default function SelectShowcase() {
  const [value, setValue] = createSignal<string[]>(["Apple"])

  return (
    <div class="flex flex-col gap-12">
      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <Select
          collection={fruitCollection}
          open={true}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={fruitCollection.items}>
              {(item) => <SelectItem item={item}>{item}</SelectItem>}
            </For>
          </SelectContent>
        </Select>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">With value</h2>
        <Select
          collection={fruitCollection}
          defaultValue={["Banana"]}
          open={true}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={fruitCollection.items}>
              {(item) => <SelectItem item={item}>{item}</SelectItem>}
            </For>
          </SelectContent>
        </Select>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Trigger sizes</h2>
        <div class="flex flex-wrap items-center gap-4">
          <Select
            collection={fruitCollection}
            positioning={{ offset: { mainAxis: 4 } }}
          >
            <SelectTrigger size="default">
              <SelectValue placeholder="Default" />
            </SelectTrigger>
            <SelectContent portalled={false}>
              <For each={fruitCollection.items}>
                {(item) => <SelectItem item={item}>{item}</SelectItem>}
              </For>
            </SelectContent>
          </Select>
          <Select
            collection={fruitCollection}
            positioning={{ offset: { mainAxis: 4 } }}
          >
            <SelectTrigger size="sm">
              <SelectValue placeholder="Small" />
            </SelectTrigger>
            <SelectContent portalled={false}>
              <For each={fruitCollection.items}>
                {(item) => <SelectItem item={item}>{item}</SelectItem>}
              </For>
            </SelectContent>
          </Select>
        </div>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Grouped</h2>
        <Select
          collection={groupedCollection}
          open={true}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an item" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={groupedCollection.group()}>
              {([label, items]) => (
                <SelectGroup>
                  <SelectLabel>{label}</SelectLabel>
                  <For each={items}>
                    {(item) => (
                      <SelectItem item={item}>{item.label}</SelectItem>
                    )}
                  </For>
                </SelectGroup>
              )}
            </For>
            <SelectSeparator />
          </SelectContent>
        </Select>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Controlled</h2>
        <Select
          collection={fruitCollection}
          value={value()}
          onValueChange={(details) => setValue(details.value)}
          open={true}
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={fruitCollection.items}>
              {(item) => <SelectItem item={item}>{item}</SelectItem>}
            </For>
          </SelectContent>
        </Select>
        <p class="text-sm text-muted-fg">
          Selected: {value().join(", ") || "none"}
        </p>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <Select collection={fruitCollection} disabled>
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={fruitCollection.items}>
              {(item) => <SelectItem item={item}>{item}</SelectItem>}
            </For>
          </SelectContent>
        </Select>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Invalid</h2>
        <Select
          collection={fruitCollection}
          invalid
          positioning={{ offset: { mainAxis: 4 } }}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select a fruit" />
          </SelectTrigger>
          <SelectContent portalled={false}>
            <For each={fruitCollection.items}>
              {(item) => <SelectItem item={item}>{item}</SelectItem>}
            </For>
          </SelectContent>
        </Select>
      </section>
    </div>
  )
}
