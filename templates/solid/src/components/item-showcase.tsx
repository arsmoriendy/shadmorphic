"use client"

import { Button } from "#/components/ui/button"
import { CvaShowcase } from "#/components/cva-showcase"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
  itemCva,
} from "#/components/ui/item"
import { Kbd } from "#/components/ui/kbd"

const sampleImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'" +
  " viewBox='0 0 40 40'%3E%3Crect width='40' height='40'" +
  " fill='%23a3b7c9'/%3E%3Ccircle cx='20' cy='15' r='7'" +
  " fill='%23f3e9d2'/%3E%3C/svg%3E"

function SparklesIcon() {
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
      <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4Z" />
      <path d="M5 3v4M19 17v4M3 5h4M17 19h4" />
    </svg>
  )
}

function MailIcon() {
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
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function CopyIcon() {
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
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  )
}

function TrashIcon() {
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
      <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  )
}

function ExternalLinkIcon() {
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
      <path d="M15 3h6v6M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}

function ChevronRightIcon() {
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
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

export default function ItemShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants</h2>
        <CvaShowcase
          config={itemCva}
          component={(props) => (
            <Item {...props} class="w-40">
              <ItemMedia variant="icon">
                <SparklesIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Item</ItemTitle>
              </ItemContent>
            </Item>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <Item class="w-full max-w-md">
          <ItemMedia variant="icon">
            <MailIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Verify your email address</ItemTitle>
            <ItemDescription>
              Check your inbox for a link to confirm this address.
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button scheme="outline" size="sm">
              Verify
            </Button>
          </ItemActions>
        </Item>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Image media</h2>
        <Item class="w-full max-w-md">
          <ItemMedia variant="image">
            <img src={sampleImage} alt="Abstract portrait" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Media with an image</ItemTitle>
            <ItemDescription>
              The image media shrinks alongside the item size.
            </ItemDescription>
          </ItemContent>
        </Item>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Outline</h2>
        <Item variant="outline" class="w-full max-w-md">
          <ItemMedia variant="icon">
            <SparklesIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Outline item</ItemTitle>
            <ItemDescription>
              A bordered variant for grouping related content.
            </ItemDescription>
          </ItemContent>
        </Item>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Muted</h2>
        <Item variant="muted" class="w-full max-w-md">
          <ItemMedia variant="icon">
            <CopyIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Muted item</ItemTitle>
            <ItemDescription>
              A filled variant for secondary information.
            </ItemDescription>
          </ItemContent>
        </Item>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Compact rows</h2>
        <div class="w-full max-w-md rounded-lg border border-border bg-bg p-1">
          <Item size="xs">
            <ItemMedia variant="icon">
              <CopyIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Duplicate</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Kbd>⌘D</Kbd>
            </ItemActions>
          </Item>
          <Item size="xs">
            <ItemMedia variant="icon">
              <TrashIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Delete</ItemTitle>
            </ItemContent>
            <ItemActions>
              <Kbd>⌫</Kbd>
            </ItemActions>
          </Item>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Header and footer</h2>
        <Item variant="outline" class="w-full max-w-md">
          <ItemHeader>
            <ItemTitle>Deployment in progress</ItemTitle>
            <span class="rounded-sm bg-muted px-1.5 py-0.5 text-xs">
              Building
            </span>
          </ItemHeader>
          <ItemContent>
            <ItemDescription>
              The production build is running on the latest commit.
            </ItemDescription>
          </ItemContent>
          <ItemFooter>
            <span class="text-xs text-muted-fg">Started 2 minutes ago</span>
            <Button scheme="ghost" size="xs">
              View logs
            </Button>
          </ItemFooter>
        </Item>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Link</h2>
        <Item
          class="w-full max-w-md"
          asChild={(itemProps) => (
            <a {...itemProps()} href="#">
              <ItemMedia variant="icon">
                <ExternalLinkIcon />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>Read the documentation</ItemTitle>
                <ItemDescription>
                  Rendered as an anchor through the asChild prop.
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <ChevronRightIcon />
              </ItemActions>
            </a>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Group</h2>
        <ItemGroup class="w-full max-w-md">
          <Item size="sm">
            <ItemMedia variant="icon">
              <SparklesIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Workspace settings</ItemTitle>
              <ItemDescription>Members and permissions.</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item size="sm">
            <ItemMedia variant="icon">
              <CopyIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Export data</ItemTitle>
              <ItemDescription>Download a copy of everything.</ItemDescription>
            </ItemContent>
          </Item>
          <ItemSeparator />
          <Item size="sm">
            <ItemMedia variant="icon">
              <TrashIcon />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Delete workspace</ItemTitle>
              <ItemDescription>This action cannot be undone.</ItemDescription>
            </ItemContent>
          </Item>
        </ItemGroup>
      </section>
    </div>
  )
}
