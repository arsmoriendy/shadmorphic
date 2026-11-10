"use client"

import { Input } from "#/components/ui/input"
import { Label } from "#/components/ui/label"

export default function LabelShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Association</h2>
        <div class="flex w-64 flex-col gap-2">
          <Label for="label-showcase-email">Email</Label>
          <Input id="label-showcase-email" type="email" placeholder="Email" />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Group disabled</h2>
        <div class="group flex w-64 flex-col gap-2" data-disabled="true">
          <Label for="label-showcase-group">Disabled group</Label>
          <Input id="label-showcase-group" placeholder="Disabled" disabled />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Peer disabled</h2>
        <div class="flex w-64 flex-col gap-2">
          <Input
            id="label-showcase-peer"
            class="peer"
            placeholder="Disabled"
            disabled
          />
          <Label for="label-showcase-peer">Peer disabled label</Label>
        </div>
      </section>
    </div>
  )
}
