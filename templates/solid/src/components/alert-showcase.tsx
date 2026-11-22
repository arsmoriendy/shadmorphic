"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
  alertCva,
} from "#/components/ui/alert"
import { Button } from "#/components/ui/button"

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

function TriangleAlertIcon() {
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
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  )
}

export default function AlertShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Variants</h2>
        <CvaShowcase
          config={alertCva}
          component={(props) => (
            <Alert {...props} class="max-w-md">
              <AlertTitle>Alert</AlertTitle>
              <AlertDescription>Description</AlertDescription>
            </Alert>
          )}
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default with icon</h2>
        <Alert class="max-w-md">
          <InfoIcon />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>
            You can add components to your app using the CLI.
          </AlertDescription>
        </Alert>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Destructive with action</h2>
        <Alert variant="destructive" class="max-w-md">
          <TriangleAlertIcon />
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>
            Your session has expired. Please sign in again.
          </AlertDescription>
          <AlertAction>
            <Button scheme="outline" size="sm">
              Sign in
            </Button>
          </AlertAction>
        </Alert>
      </section>
    </div>
  )
}
