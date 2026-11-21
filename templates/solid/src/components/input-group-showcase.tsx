"use client"

import { For, Show } from "solid-js"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "#/components/ui/input-group"
import { Kbd } from "#/components/ui/kbd"
import { Separator } from "#/components/ui/separator"

const buttonSizes = ["xs", "sm", "icon-xs", "icon-sm"] as const

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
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
  )
}

function MailIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function DollarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2v20" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10" />
    </svg>
  )
}

export default function InputGroupShowcase() {
  return (
    <div class="flex w-full max-w-sm flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Inline start addon</h2>
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
            <InputGroupText>Docs</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="Search documentation..." />
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Inline end addon</h2>
        <InputGroup>
          <InputGroupInput placeholder="https://shadmorphic.dev" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Copy">
              <CopyIcon />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Both addons</h2>
        <InputGroup>
          <InputGroupAddon>
            <DollarIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="0.00" />
          <Separator orientation="vertical" class="my-1" />
          <InputGroupAddon align="inline-end">
            <InputGroupText>USD</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Block addons</h2>
        <InputGroup>
          <InputGroupAddon align="block-start" class="border-b border-border">
            <InputGroupText>Message</InputGroupText>
            <InputGroupText class="ml-auto">0 / 280</InputGroupText>
          </InputGroupAddon>
          <InputGroupTextarea placeholder="Type your message..." rows={3} />
          <InputGroupAddon align="block-end" class="border-t border-border">
            <InputGroupText>Markdown supported</InputGroupText>
            <InputGroupButton size="sm" scheme="primary" class="ml-auto">
              Send
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Button sizes</h2>
        <table
          class="border-collapse [&_td,&_th]:border [&_td,&_th]:border-border
            [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th>size</th>
              <th>Preview</th>
            </tr>
          </thead>
          <tbody>
            <For each={buttonSizes}>
              {(size) => (
                <tr>
                  <td>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {size}
                    </code>
                  </td>
                  <td>
                    <InputGroup>
                      <InputGroupInput placeholder="Placeholder" />
                      <InputGroupAddon align="inline-end">
                        <Show
                          when={size.startsWith("icon")}
                          fallback={
                            <InputGroupButton size={size}>
                              Action
                            </InputGroupButton>
                          }
                        >
                          <InputGroupButton size={size} aria-label="Add">
                            <PlusIcon />
                          </InputGroupButton>
                        </Show>
                      </InputGroupAddon>
                    </InputGroup>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <InputGroup data-disabled>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Disabled group" disabled />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Clear</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Invalid</h2>
        <InputGroup>
          <InputGroupAddon>
            <MailIcon />
          </InputGroupAddon>
          <InputGroupInput invalid placeholder="you@example.com" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton>Check</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Search</h2>
        <InputGroup>
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search everything..." />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </InputGroupAddon>
        </InputGroup>
      </section>
    </div>
  )
}
