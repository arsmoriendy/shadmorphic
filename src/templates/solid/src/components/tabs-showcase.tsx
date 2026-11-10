"use client"

import { For, Show } from "solid-js"
import {
  TabsContent,
  TabsContext,
  TabsIndicator,
  TabsList,
  TabsRoot,
  TabsTrigger,
  type TabsListProps,
  type TabsRootProps,
} from "#/components/ui/tabs"

const tabs = [
  {
    value: "overview",
    label: "Overview",
    content: "A showcase of the tabs component.",
  },
  {
    value: "activity",
    label: "Activity",
    content: "Recent changes and updates.",
  },
  {
    value: "settings",
    label: "Settings",
    content: "Manage your preferences.",
  },
]

type DemoTabsProps = {
  variant?: TabsListProps["variant"]
  orientation?: TabsRootProps["orientation"]
  disabledValue?: string
  icon?: boolean
}

function DemoTabs(props: DemoTabsProps) {
  return (
    <TabsRoot
      defaultValue="overview"
      orientation={props.orientation}
      class="w-full max-w-md"
    >
      <TabsList variant={props.variant}>
        <For each={tabs}>
          {(tab) => (
            <TabsTrigger
              value={tab.value}
              disabled={tab.value === props.disabledValue}
            >
              <Show when={props.icon && tab.value === "overview"}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  data-icon="inline-start"
                  aria-hidden="true"
                >
                  <path d="M3 6h18M3 12h18M3 18h18" />
                </svg>
              </Show>
              {tab.label}
            </TabsTrigger>
          )}
        </For>
        <TabsIndicator />
      </TabsList>
      <For each={tabs}>
        {(tab) => (
          <TabsContent value={tab.value}>
            <p class="pt-2 text-sm text-muted-fg">{tab.content}</p>
          </TabsContent>
        )}
      </For>
    </TabsRoot>
  )
}

function ContextDemo() {
  return (
    <TabsRoot defaultValue="overview" class="w-full max-w-md">
      <TabsList variant="line">
        <For each={tabs}>
          {(tab) => <TabsTrigger value={tab.value}>{tab.label}</TabsTrigger>}
        </For>
        <TabsIndicator />
      </TabsList>
      <For each={tabs}>{(tab) => <TabsContent value={tab.value} />}</For>
      <TabsContext>
        {(tabsApi) => (
          <p class="text-sm text-muted-fg">
            Selected: <code>{tabsApi().value}</code>
          </p>
        )}
      </TabsContext>
    </TabsRoot>
  )
}

export default function TabsShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default</h2>
        <DemoTabs />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Line</h2>
        <DemoTabs variant="line" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <DemoTabs orientation="vertical" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical line</h2>
        <DemoTabs variant="line" orientation="vertical" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">States</h2>
        <DemoTabs variant="line" disabledValue="activity" icon />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Context</h2>
        <ContextDemo />
      </section>
    </div>
  )
}
