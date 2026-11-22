"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import {
  Marker,
  MarkerContent,
  MarkerIcon,
  markerCva,
} from "#/components/ui/marker"

function InfoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M8 2v4M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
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
  )
}

export default function MarkerShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants</h2>
        <CvaShowcase
          config={markerCva}
          component={(props) => (
            <Marker {...props} class="max-w-md">
              <MarkerIcon>
                <InfoIcon />
              </MarkerIcon>
              <MarkerContent>Marker</MarkerContent>
            </Marker>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default</h2>
        <Marker class="max-w-md">
          <MarkerIcon>
            <CalendarIcon />
          </MarkerIcon>
          <MarkerContent>Next appointment on Friday at 10:00.</MarkerContent>
        </Marker>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Separator</h2>
        <Marker variant="separator" class="max-w-md">
          <MarkerIcon>
            <CheckIcon />
          </MarkerIcon>
          <MarkerContent>All changes saved</MarkerContent>
        </Marker>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Border</h2>
        <Marker variant="border" class="max-w-md">
          <MarkerIcon>
            <InfoIcon />
          </MarkerIcon>
          <MarkerContent>
            Read the <a href="#">documentation</a> for more details.
          </MarkerContent>
        </Marker>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Link</h2>
        <Marker
          asChild={(props) => (
            <a href="#" {...props()}>
              <MarkerIcon>
                <InfoIcon />
              </MarkerIcon>
              <MarkerContent>Rendered as a link</MarkerContent>
            </a>
          )}
        />
      </section>
    </div>
  )
}
