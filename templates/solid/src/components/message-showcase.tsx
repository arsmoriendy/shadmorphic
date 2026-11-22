"use client"

import { ParentProps } from "solid-js"
import { Avatar, AvatarFallback } from "#/components/ui/avatar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "#/components/ui/message"

function MessageBubble(props: ParentProps<{ tone?: "primary" | "muted" }>) {
  return (
    <div
      data-slot="bubble"
      class={
        props.tone === "primary"
          ? "w-fit max-w-[80%] rounded-xl bg-primary px-3 py-2 text-primary-fg"
          : "w-fit max-w-[80%] rounded-xl bg-muted px-3 py-2"
      }
    >
      {props.children}
    </div>
  )
}

export default function MessageShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Conversation</h2>
        <div
          class="flex w-full max-w-md flex-col rounded-xl border border-border
            bg-card p-4"
        >
          <MessageGroup>
            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader class="gap-2">
                  <span>Alice</span>
                  <span class="text-muted-fg">10:24 AM</span>
                </MessageHeader>
                <MessageBubble>
                  Hey! Are we still on for the design review?
                </MessageBubble>
              </MessageContent>
            </Message>

            <Message align="end">
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>ME</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader class="gap-2">
                  <span>You</span>
                  <span class="text-muted-fg">10:26 AM</span>
                </MessageHeader>
                <MessageBubble tone="primary">
                  Yes, see you at 2. I will bring the latest mockups.
                </MessageBubble>
              </MessageContent>
            </Message>

            <Message>
              <MessageAvatar>
                <Avatar>
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
              </MessageAvatar>
              <MessageContent>
                <MessageHeader class="gap-2">
                  <span>Alice</span>
                  <span class="text-muted-fg">10:27 AM</span>
                </MessageHeader>
                <MessageBubble>Perfect, I will book the room.</MessageBubble>
              </MessageContent>
            </Message>
          </MessageGroup>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Alignment</h2>
        <div class="flex w-full max-w-md flex-col gap-2">
          <Message align="start">
            <MessageContent>
              <MessageHeader class="gap-2">
                <span>Start</span>
                <span class="text-muted-fg">aligned to the start</span>
              </MessageHeader>
              <MessageBubble>Messages default to the start.</MessageBubble>
            </MessageContent>
          </Message>

          <Message align="end">
            <MessageContent>
              <MessageHeader class="gap-2">
                <span>End</span>
                <span class="text-muted-fg">aligned to the end</span>
              </MessageHeader>
              <MessageBubble tone="primary">
                End alignment reverses the row.
              </MessageBubble>
              <MessageFooter class="gap-2">
                <span>Delivered</span>
                <span class="text-muted-fg">Seen just now</span>
              </MessageFooter>
            </MessageContent>
          </Message>
        </div>
      </section>
    </div>
  )
}
