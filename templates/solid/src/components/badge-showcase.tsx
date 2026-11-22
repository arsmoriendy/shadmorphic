"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import { Badge, badgeCva } from "#/components/ui/badge"

export default function BadgeShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <CvaShowcase
        config={badgeCva}
        component={(props) => <Badge {...props}>Badge</Badge>}
      />

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">With icon</h2>
        <div class="flex flex-wrap items-center gap-2">
          <Badge>
            <svg
              data-icon="inline-start"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Verified
          </Badge>
          <Badge variant="secondary">
            New
            <svg
              data-icon="inline-end"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Badge>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Link</h2>
        <div class="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            asChild={(props) => (
              <a href="#" {...props()}>
                Open link
              </a>
            )}
          />
          <Badge
            variant="secondary"
            asChild={(props) => (
              <a href="#" {...props()}>
                Open link
                <svg
                  data-icon="inline-end"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            )}
          />
        </div>
      </section>
    </div>
  )
}
