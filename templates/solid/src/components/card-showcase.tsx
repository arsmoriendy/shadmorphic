"use client"

import { Button } from "#/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#/components/ui/card"

const sampleImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'" +
  " viewBox='0 0 400 200'%3E%3Crect width='400' height='200'" +
  " fill='%23a3b7c9'/%3E%3Ccircle cx='200' cy='100' r='48'" +
  " fill='%23f3e9d2'/%3E%3C/svg%3E"

function MoreIcon() {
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
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </svg>
  )
}

function ResetIcon() {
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
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
    </svg>
  )
}

export default function CardShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Default</h2>
        <Card class="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>You have 3 unread messages.</CardDescription>
            <CardAction>
              <Button scheme="ghost" size="icon-sm" aria-label="Card options">
                <MoreIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-fg">
              Your notifications will appear here. Mark them as read or clear
              them all.
            </p>
          </CardContent>
          <CardFooter class="gap-2">
            <Button size="sm">Mark all as read</Button>
            <Button scheme="outline" size="sm">
              View all
            </Button>
          </CardFooter>
        </Card>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Small</h2>
        <Card size="sm" class="w-full max-w-sm">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>
              Customize how the interface looks.
            </CardDescription>
            <CardAction>
              <Button
                scheme="ghost"
                size="icon-xs"
                aria-label="Reset appearance"
              >
                <ResetIcon />
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-fg">
              The small card reduces spacing and title size.
            </p>
          </CardContent>
          <CardFooter>
            <Button scheme="outline" size="xs">
              Reset
            </Button>
          </CardFooter>
        </Card>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Image</h2>
        <Card class="w-full max-w-sm">
          <img
            src={sampleImage}
            alt="Abstract landscape"
            class="h-32 w-full object-cover"
          />
          <CardHeader>
            <CardTitle>Living room sofa</CardTitle>
            <CardDescription>
              A comfortable sofa for modern spaces.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-muted-fg">
              The image sits flush against the card edges and shares the top
              radius.
            </p>
          </CardContent>
          <CardFooter class="justify-between">
            <span class="text-xs text-muted-fg">Free shipping</span>
            <Button size="sm">Add to cart</Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  )
}
