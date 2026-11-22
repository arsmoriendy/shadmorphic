"use client"

import { For } from "solid-js"
import { CvaShowcase } from "#/components/cva-showcase"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
  attachmentCva,
} from "#/components/ui/attachment"

const sampleImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'" +
  " viewBox='0 0 64 64'%3E%3Crect width='64' height='64'" +
  " fill='%23a3b7c9'/%3E%3Ccircle cx='32' cy='24' r='10'" +
  " fill='%23f3e9d2'/%3E%3Cpath d='M8 56c6-14 20-18 30-12" +
  " 10 6 14 10 18 12' stroke='%23f3e9d2' stroke-width='4'" +
  " fill='none'/%3E%3C/svg%3E"

const states = ["idle", "uploading", "processing", "error", "done"] as const

const groupFiles = ["brief.pdf", "budget.xlsx", "notes.md"]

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
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}

function XIcon() {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  )
}

function DownloadIcon() {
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
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  )
}

function StateAttachment(props: { state: (typeof states)[number] }) {
  return (
    <Attachment state={props.state} class="w-64">
      <AttachmentMedia variant="icon">
        <FileIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>project-brief.pdf</AttachmentTitle>
        <AttachmentDescription>2.4 MB</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Remove">
          <XIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}

export default function AttachmentShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants</h2>
        <CvaShowcase
          config={attachmentCva}
          component={(props) => (
            <Attachment {...props}>
              <AttachmentMedia variant="icon">
                <FileIcon />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>report.pdf</AttachmentTitle>
                <AttachmentDescription>2.4 MB</AttachmentDescription>
              </AttachmentContent>
            </Attachment>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">States</h2>
        <div class="flex flex-wrap gap-4">
          <For each={states}>
            {(state) => (
              <div class="flex flex-col items-center gap-1.5">
                <StateAttachment state={state} />
                <code class="bg-muted px-1 text-xs text-muted-fg">{state}</code>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Media</h2>
        <div class="flex flex-wrap items-start gap-4">
          <Attachment class="w-64">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>contract.pdf</AttachmentTitle>
              <AttachmentDescription>1.1 MB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
          <Attachment class="w-64">
            <AttachmentMedia variant="image">
              <img src={sampleImage} alt="Abstract preview" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>cover.png</AttachmentTitle>
              <AttachmentDescription>840 KB</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Actions and trigger</h2>
        <div class="flex flex-wrap items-start gap-4">
          <Attachment class="w-64">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>project-brief.pdf</AttachmentTitle>
              <AttachmentDescription>2.4 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Download">
                <DownloadIcon />
              </AttachmentAction>
              <AttachmentAction aria-label="Remove" scheme="destructive">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
            <AttachmentTrigger aria-label="Open project-brief.pdf" />
          </Attachment>
          <Attachment class="w-64">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>proposal.pdf</AttachmentTitle>
              <AttachmentDescription>3.7 MB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentTrigger
              asChild={(triggerProps) => (
                <a
                  {...triggerProps()}
                  href="#"
                  aria-label="Open proposal.pdf"
                />
              )}
            />
          </Attachment>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Group</h2>
        <AttachmentGroup class="w-full max-w-xl">
          <For each={groupFiles}>
            {(name) => (
              <Attachment size="sm" class="w-56">
                <AttachmentMedia variant="icon">
                  <FileIcon />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{name}</AttachmentTitle>
                  <AttachmentDescription>1.2 MB</AttachmentDescription>
                </AttachmentContent>
              </Attachment>
            )}
          </For>
        </AttachmentGroup>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div class="flex flex-wrap items-start gap-4">
          <Attachment orientation="vertical">
            <AttachmentMedia variant="image">
              <img src={sampleImage} alt="Abstract preview" />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>cover.png</AttachmentTitle>
              <AttachmentDescription>840 KB</AttachmentDescription>
            </AttachmentContent>
            <AttachmentActions>
              <AttachmentAction aria-label="Remove">
                <XIcon />
              </AttachmentAction>
            </AttachmentActions>
          </Attachment>
          <Attachment orientation="vertical" state="error">
            <AttachmentMedia variant="icon">
              <FileIcon />
            </AttachmentMedia>
            <AttachmentContent>
              <AttachmentTitle>broken.zip</AttachmentTitle>
              <AttachmentDescription>Upload failed</AttachmentDescription>
            </AttachmentContent>
          </Attachment>
        </div>
      </section>
    </div>
  )
}
