"use client"

import type { ToastOptions } from "@ark-ui/solid/toast"
import { For } from "solid-js"
import { Button } from "#/components/ui/button"
import { createToastManager, Toast, Toaster } from "#/components/ui/toast"

const toastExamples = [
  {
    type: "success",
    title: "Changes saved",
    description: "Your profile has been updated.",
  },
  {
    type: "info",
    title: "New message",
    description: "You have a new message from Alex.",
  },
  {
    type: "warning",
    title: "Storage almost full",
    description: "You have used 90% of your storage.",
  },
  {
    type: "error",
    title: "Something went wrong",
    description: "Your changes could not be saved.",
  },
  {
    type: "loading",
    title: "Uploading file",
    description: "This may take a moment.",
  },
] as const

type ToastCase = {
  label: string
  options: ToastOptions
}

const toastCases: ToastCase[] = [
  {
    label: "Title only",
    options: { title: "Changes saved", type: "success" },
  },
  {
    label: "Description only",
    options: { description: "No title on this one.", type: "info" },
  },
  {
    label: "Title and description",
    options: {
      title: "New message",
      description: "You have a new message from Alex.",
      type: "info",
    },
  },
  {
    label: "Action only",
    options: {
      action: { label: "Undo", onClick: () => {} },
      type: "warning",
    },
  },
  {
    label: "Title and action",
    options: {
      title: "File moved to trash",
      action: { label: "Undo", onClick: () => {} },
    },
  },
  {
    label: "Description and action",
    options: {
      description: "Your message was sent.",
      action: { label: "View", onClick: () => {} },
    },
  },
  {
    label: "Neither title nor description",
    options: { type: "error" },
  },
]

const inlineGroupStyle = {
  position: "relative",
  inset: "auto",
  display: "flex",
  "flex-direction": "column",
  "align-items": "stretch",
  width: "100%",
} as const

export default function ToastShowcase() {
  const defaultManager = createToastManager({
    placement: "bottom-end",
    overlap: true,
    max: 4,
  })
  const customManager = createToastManager({
    placement: "bottom-end",
    overlap: true,
    max: 4,
  })
  const cases = toastCases.map((toastCase, index) => ({
    ...toastCase,
    id: `toast-case-${index}`,
    manager: createToastManager({
      placement: "bottom-end",
      overlap: true,
      max: 1,
    }),
  }))

  const createDefaultToast = (example: (typeof toastExamples)[number]) => {
    defaultManager.create({
      title: example.title,
      description: example.description,
      type: example.type,
    })
  }

  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Toaster</h2>
        <div class="flex flex-wrap gap-2">
          <For each={toastExamples}>
            {(example) => (
              <Button
                scheme="outline"
                size="sm"
                onClick={() => createDefaultToast(example)}
              >
                {example.type}
              </Button>
            )}
          </For>
          <Button
            scheme="outline"
            size="sm"
            onClick={() =>
              defaultManager.create({
                title: "Event created",
                description: "Sunday, December 03, 2023 at 9:00 AM",
                action: { label: "Undo", onClick: () => {} },
              })
            }
          >
            action
          </Button>
          <Button
            scheme="ghost"
            size="sm"
            onClick={() => defaultManager.dismiss()}
          >
            Dismiss all
          </Button>
        </div>
        <div class="flex min-h-56 flex-col justify-end">
          <Toaster
            portalled={false}
            toaster={defaultManager}
            style={inlineGroupStyle}
          />
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Cases</h2>
        <div class="flex flex-col gap-4">
          <For each={cases}>
            {(toastCase) => (
              <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-4">
                <div class="flex shrink-0 flex-col items-start gap-1 sm:w-56">
                  <span class="text-sm text-muted-fg">{toastCase.label}</span>
                  <Button
                    scheme="outline"
                    size="sm"
                    onClick={() =>
                      toastCase.manager.create({
                        ...toastCase.options,
                        id: toastCase.id,
                      })
                    }
                  >
                    Show
                  </Button>
                </div>
                <div class="flex min-h-24 flex-1 flex-col justify-end">
                  <Toaster
                    portalled={false}
                    toaster={toastCase.manager}
                    style={inlineGroupStyle}
                  />
                </div>
              </div>
            )}
          </For>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Parts</h2>
        <div class="flex flex-wrap gap-2">
          <Button
            scheme="outline"
            size="sm"
            onClick={() =>
              customManager.create({
                title: "Custom toast",
                description: "Rendered with the atomic parts.",
              })
            }
          >
            custom
          </Button>
          <Button
            scheme="ghost"
            size="sm"
            onClick={() => customManager.dismiss()}
          >
            Dismiss all
          </Button>
        </div>
        <div class="flex min-h-56 flex-col justify-end">
          <Toaster
            portalled={false}
            toaster={customManager}
            style={inlineGroupStyle}
          >
            {() => (
              <Toast>
                <Toast.Content>
                  <div class="flex min-w-0 flex-1 flex-col gap-1">
                    <Toast.Title />
                    <Toast.Description />
                  </div>
                  <Toast.Close />
                </Toast.Content>
              </Toast>
            )}
          </Toaster>
        </div>
      </section>
    </div>
  )
}
