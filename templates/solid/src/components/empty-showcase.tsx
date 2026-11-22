"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import { Button } from "#/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  emptyMediaCva,
} from "#/components/ui/empty"

function InboxIcon(props: { class?: string }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      class={props.class}
      aria-hidden="true"
    >
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  )
}

export default function EmptyShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default</h2>
        <Empty class="border">
          <EmptyHeader>
            <EmptyMedia>
              <InboxIcon class="size-10" />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
            <EmptyDescription>
              No notifications yet. New messages will appear here.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Refresh</Button>
          </EmptyContent>
        </Empty>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Icon media</h2>
        <Empty class="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <InboxIcon />
            </EmptyMedia>
            <EmptyTitle>No messages</EmptyTitle>
            <EmptyDescription>
              No notifications yet. New messages will appear here.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Refresh</Button>
          </EmptyContent>
        </Empty>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Media variants</h2>
        <CvaShowcase
          config={emptyMediaCva}
          component={(props) => (
            <EmptyMedia {...props}>
              <InboxIcon />
            </EmptyMedia>
          )}
        />
      </section>
    </div>
  )
}
