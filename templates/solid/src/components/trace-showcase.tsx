"use client"

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "#/components/ui/trace"

export default function TraceShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Statuses</h2>
        <Trace class="max-w-md">
          <TraceLine>
            <TraceIcon>
              <CheckIcon />
            </TraceIcon>
            <TraceTitle>Read package.json</TraceTitle>
            <TraceDescription>12ms</TraceDescription>
          </TraceLine>
          <TraceLine status="running">
            <TraceIcon>
              <LoaderIcon />
            </TraceIcon>
            <TraceTitle>Resolving dependencies</TraceTitle>
            <TraceDescription>running</TraceDescription>
          </TraceLine>
          <TraceLine status="error">
            <TraceIcon>
              <CircleAlertIcon />
            </TraceIcon>
            <TraceTitle>Type check failed</TraceTitle>
            <TraceDescription>2 errors</TraceDescription>
          </TraceLine>
          <TraceLine status="pending">
            <TraceIcon>
              <CircleIcon />
            </TraceIcon>
            <TraceTitle>Writing output</TraceTitle>
            <TraceDescription>queued</TraceDescription>
          </TraceLine>
        </Trace>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Nested collapsible</h2>
        <TraceCollapsible defaultOpen class="max-w-md">
          <TraceCollapsibleTrigger>
            <TraceLine>
              <TraceIcon>
                <FolderIcon />
              </TraceIcon>
              <TraceTitle>src/components</TraceTitle>
              <TraceDescription>4 files</TraceDescription>
            </TraceLine>
          </TraceCollapsibleTrigger>
          <TraceCollapsibleContent>
            <Trace>
              <TraceLine>
                <TraceIcon>
                  <FileIcon />
                </TraceIcon>
                <TraceTitle>button.tsx</TraceTitle>
                <TraceDescription>1.4kb</TraceDescription>
              </TraceLine>
              <TraceLine>
                <TraceIcon>
                  <FileIcon />
                </TraceIcon>
                <TraceTitle>trace.tsx</TraceTitle>
                <TraceDescription>2.1kb</TraceDescription>
              </TraceLine>
              <TraceLine status="pending">
                <TraceIcon>
                  <CircleIcon />
                </TraceIcon>
                <TraceTitle>index.ts</TraceTitle>
                <TraceDescription>queued</TraceDescription>
              </TraceLine>
            </Trace>
          </TraceCollapsibleContent>
        </TraceCollapsible>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Line inside a link</h2>
        <Trace class="max-w-md">
          <a href="#">
            <TraceLine>
              <TraceIcon>
                <ExternalLinkIcon />
              </TraceIcon>
              <TraceTitle>Open the full trace log</TraceTitle>
              <TraceDescription>hover me</TraceDescription>
            </TraceLine>
          </a>
        </Trace>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Icon after title</h2>
        <Trace class="max-w-md">
          <TraceLine>
            <TraceTitle>Build finished</TraceTitle>
            <TraceIcon>
              <CheckIcon />
            </TraceIcon>
            <TraceDescription>1.2s</TraceDescription>
          </TraceLine>
        </Trace>
      </section>
    </div>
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

function LoaderIcon() {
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
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}

function CircleAlertIcon() {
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
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  )
}

function CircleIcon() {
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
    </svg>
  )
}

function FolderIcon() {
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
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </svg>
  )
}

function FileIcon() {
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
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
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
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  )
}
