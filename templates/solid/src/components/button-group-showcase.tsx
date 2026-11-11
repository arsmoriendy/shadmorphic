"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import { Button } from "#/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  buttonGroupCva,
} from "#/components/ui/button-group"
import { Input } from "#/components/ui/input"

export default function ButtonGroupShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Orientation</h2>
        <CvaShowcase
          config={buttonGroupCva}
          component={(props) => (
            <ButtonGroup {...props}>
              <Button scheme="outline" size="sm">
                A
              </Button>
              <Button scheme="outline" size="sm">
                B
              </Button>
            </ButtonGroup>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <ButtonGroup>
          <Button scheme="outline">Archive</Button>
          <Button scheme="outline">Report</Button>
          <Button scheme="outline">Delete</Button>
        </ButtonGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <ButtonGroup orientation="vertical">
          <Button scheme="secondary">Follow</Button>
          <ButtonGroupSeparator orientation="horizontal" />
          <Button scheme="secondary">Mute</Button>
          <ButtonGroupSeparator orientation="horizontal" />
          <Button scheme="secondary">Block</Button>
        </ButtonGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">With text</h2>
        <ButtonGroup>
          <ButtonGroupText>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
            </svg>
            https://example.com
          </ButtonGroupText>
          <Button scheme="outline">Copy</Button>
        </ButtonGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">With input</h2>
        <ButtonGroup class="max-w-sm">
          <Input placeholder="Search..." />
          <Button scheme="outline" size="icon" aria-label="Search">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Button>
        </ButtonGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">With separator</h2>
        <ButtonGroup>
          <Button scheme="secondary">Cut</Button>
          <ButtonGroupSeparator />
          <Button scheme="secondary">Copy</Button>
          <ButtonGroupSeparator />
          <Button scheme="secondary">Paste</Button>
        </ButtonGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Sizes</h2>
        <div class="flex flex-col items-start gap-4">
          <ButtonGroup>
            <Button scheme="outline" size="xs">
              xs
            </Button>
            <Button scheme="outline" size="xs">
              xs
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button scheme="outline" size="sm">
              sm
            </Button>
            <Button scheme="outline" size="sm">
              sm
            </Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button scheme="outline" size="icon-sm" aria-label="Previous">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </Button>
            <Button scheme="outline" size="icon-sm" aria-label="Next">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </Button>
            <Button scheme="outline" size="icon-sm" aria-label="More">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </Button>
          </ButtonGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Mixed schemes</h2>
        <div class="flex flex-wrap items-start gap-4">
          <ButtonGroup>
            <Button>Primary</Button>
            <Button scheme="outline">Outline</Button>
            <Button scheme="secondary">Secondary</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button scheme="secondary">Save</Button>
            <ButtonGroupSeparator />
            <Button scheme="destructive">Delete</Button>
          </ButtonGroup>
          <ButtonGroup>
            <Button scheme="ghost">Ghost</Button>
            <Button scheme="link">Link</Button>
          </ButtonGroup>
        </div>
      </section>
    </div>
  )
}
