"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import { Toggle, toggleCva } from "#/components/ui/toggle"

export default function ToggleShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variant and size</h2>
        <CvaShowcase
          config={toggleCva}
          component={(props) => <Toggle {...props}>Toggle</Toggle>}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">States</h2>
        <div class="flex flex-wrap items-center gap-2">
          <Toggle>Off</Toggle>
          <Toggle defaultPressed>On</Toggle>
          <Toggle disabled>Disabled</Toggle>
          <Toggle defaultPressed disabled>
            On disabled
          </Toggle>
        </div>
      </section>
    </div>
  )
}
