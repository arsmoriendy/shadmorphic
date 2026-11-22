"use client"

import { Slider } from "#/components/ui/slider"

export default function SliderShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Single value</h2>
        <div class="w-full max-w-sm">
          <Slider defaultValue={[40]} max={100} />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Range</h2>
        <div class="w-full max-w-sm">
          <Slider defaultValue={[25, 75]} max={100} />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div class="flex h-40 items-center">
          <Slider defaultValue={[40]} max={100} orientation="vertical" />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <div class="w-full max-w-sm">
          <Slider defaultValue={[60]} max={100} disabled />
        </div>
      </section>
    </div>
  )
}
