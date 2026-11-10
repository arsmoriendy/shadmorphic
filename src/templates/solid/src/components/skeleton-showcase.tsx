"use client"

import { Skeleton } from "#/components/ui/skeleton"

export default function SkeletonShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Text</h2>
        <div class="flex w-64 flex-col gap-2">
          <Skeleton class="h-3 w-full" />
          <Skeleton class="h-3 w-5/6" />
          <Skeleton class="h-3 w-3/4" />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Avatar</h2>
        <Skeleton class="size-10 rounded-full" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Card</h2>
        <div
          class="flex w-72 flex-col gap-3 rounded-lg border border-border p-3"
        >
          <Skeleton class="h-24 w-full" />
          <div class="flex flex-col gap-2">
            <Skeleton class="h-3 w-4/5" />
            <Skeleton class="h-3 w-3/5" />
          </div>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Table row</h2>
        <div
          class="flex w-full max-w-md flex-col gap-2 rounded-lg border
            border-border p-3"
        >
          <Skeleton class="h-3 w-1/3" />
          <div class="grid grid-cols-4 gap-4">
            <Skeleton class="h-3" />
            <Skeleton class="h-3" />
            <Skeleton class="h-3" />
            <Skeleton class="h-3" />
          </div>
        </div>
      </section>
    </div>
  )
}
