import { Accessor, For, createSignal } from "solid-js"
import { Avatar, AvatarFallback } from "#/components/ui/avatar"
import { Bubble, BubbleContent } from "#/components/ui/bubble"
import { Button } from "#/components/ui/button"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "#/components/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "#/components/ui/message-scroller"
import {
  useMessageScroller,
  useMessageScrollerScrollable,
  useMessageScrollerVisibility,
} from "#/lib/message-scroller"

type DemoMessage = {
  author: string
  id: string
  role: "assistant" | "user"
  text: string
  time: string
}

const INITIAL_MESSAGES: DemoMessage[] = [
  {
    id: "msg-1",
    role: "user",
    author: "You",
    time: "10:02",
    text: "Morning! Can you take a look at the deploy pipeline before standup?",
  },
  {
    id: "msg-2",
    role: "assistant",
    author: "Assistant",
    time: "10:03",
    text: "On it. The build is green; I am checking the release step now.",
  },
  {
    id: "msg-3",
    role: "user",
    author: "You",
    time: "10:04",
    text: "The staging deploy looked slow yesterday. Is that expected?",
  },
  {
    id: "msg-4",
    role: "assistant",
    author: "Assistant",
    time: "10:05",
    text: "No. The staging job waited 90 seconds for a runner, which is unusual.",
  },
  {
    id: "msg-5",
    role: "assistant",
    author: "Assistant",
    time: "10:06",
    text: "I am comparing it with the last ten runs to see whether the queue is backing up.",
  },
  {
    id: "msg-6",
    role: "user",
    author: "You",
    time: "10:07",
    text: "Could it be the new test split?",
  },
  {
    id: "msg-7",
    role: "assistant",
    author: "Assistant",
    time: "10:08",
    text: "Possibly. The split doubled the number of parallel jobs.",
  },
  {
    id: "msg-8",
    role: "assistant",
    author: "Assistant",
    time: "10:09",
    text: "I will check the runner pool capacity before changing anything.",
  },
  {
    id: "msg-9",
    role: "user",
    author: "You",
    time: "10:10",
    text: "Good. Let us not change the split until we know why the queue is slow.",
  },
  {
    id: "msg-10",
    role: "assistant",
    author: "Assistant",
    time: "10:11",
    text: "Agreed. I will pull the queue metrics and post a short summary.",
  },
  {
    id: "msg-11",
    role: "assistant",
    author: "Assistant",
    time: "10:13",
    text: "The longest wait is on the macOS runner; the Linux queue is fine.",
  },
  {
    id: "msg-12",
    role: "user",
    author: "You",
    time: "10:14",
    text: "Then keep the rollback ready and watch the next two deploys.",
  },
  {
    id: "msg-13",
    role: "assistant",
    author: "Assistant",
    time: "10:15",
    text: "Will do. I will flag it if the wait crosses two minutes again.",
  },
  {
    id: "msg-14",
    role: "user",
    author: "You",
    time: "10:16",
    text: "Thanks. Also add a note to the release checklist.",
  },
  {
    id: "msg-15",
    role: "assistant",
    author: "Assistant",
    time: "10:17",
    text: "Added a note to confirm runner availability before the split runs.",
  },
  {
    id: "msg-16",
    role: "assistant",
    author: "Assistant",
    time: "10:18",
    text: "Next deploy starts in twenty minutes; I will keep this thread updated.",
  },
]

const OLDER_MESSAGES: Omit<DemoMessage, "id">[] = [
  {
    role: "assistant",
    author: "Assistant",
    time: "Yesterday",
    text: "Earlier thread: the runner pool was reduced to half capacity during the migration.",
  },
  {
    role: "assistant",
    author: "Assistant",
    time: "Yesterday",
    text: "The macOS queue cleared once the second host came back online.",
  },
  {
    role: "assistant",
    author: "Assistant",
    time: "Yesterday",
    text: "The split was introduced after that incident to keep the feedback loop short.",
  },
  {
    role: "assistant",
    author: "Assistant",
    time: "Yesterday",
    text: "No follow-up was needed at the time.",
  },
]

function MessageRow(props: { message: DemoMessage }) {
  const isUser = () => props.message.role === "user"

  return (
    <Message align={isUser() ? "end" : "start"}>
      <MessageAvatar>
        <Avatar>
          <AvatarFallback>{isUser() ? "ME" : "AI"}</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <MessageHeader class="gap-2">
          <span>{props.message.author}</span>
          <span class="text-muted-fg">{props.message.time}</span>
        </MessageHeader>
        <Bubble variant={isUser() ? "default" : "muted"}>
          <BubbleContent>{props.message.text}</BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  )
}

function ScrollerDemo(props: {
  messages: Accessor<DemoMessage[]>
  onPrepend: () => void
  onStream: () => void
}) {
  const { scrollToEnd, scrollToMessage, scrollToStart } = useMessageScroller()
  const scrollable = useMessageScrollerScrollable()
  const visibility = useMessageScrollerVisibility()
  const scrollableLabel = () =>
    `start ${scrollable().start} / end ${scrollable().end}`

  return (
    <div class="flex w-full max-w-md flex-col gap-3">
      <div class="flex flex-wrap gap-2">
        <Button
          scheme="outline"
          size="sm"
          onClick={() => scrollToStart({ behavior: "smooth" })}
        >
          Scroll to start
        </Button>
        <Button
          scheme="outline"
          size="sm"
          onClick={() => scrollToEnd({ behavior: "smooth" })}
        >
          Scroll to end
        </Button>
        <Button
          scheme="outline"
          size="sm"
          onClick={() => scrollToMessage("msg-3", { behavior: "smooth" })}
        >
          Jump to msg-3
        </Button>
      </div>

      <div
        class="flex h-96 flex-col overflow-hidden rounded-xl border
          border-border bg-card"
      >
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent class="p-4">
              <For each={props.messages()}>
                {(message) => (
                  <MessageScrollerItem
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <MessageRow message={message} />
                  </MessageScrollerItem>
                )}
              </For>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </div>

      <div class="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-fg">
        <span>Scrollable: {scrollableLabel()}</span>
        <span>Visible: {visibility().visibleMessageIds.length}</span>
        <span>Current anchor: {visibility().currentAnchorId ?? "none"}</span>
      </div>

      <div class="flex flex-wrap gap-2">
        <Button scheme="secondary" size="sm" onClick={props.onPrepend}>
          Prepend older
        </Button>
        <Button scheme="secondary" size="sm" onClick={props.onStream}>
          Stream reply
        </Button>
      </div>
    </div>
  )
}

export default function MessageScrollerShowcase() {
  const [messages, setMessages] = createSignal<DemoMessage[]>(INITIAL_MESSAGES)
  let prependBatch = 0
  let streamBatch = 0

  function prependOlder() {
    prependBatch += 1
    const batch = prependBatch
    const older = OLDER_MESSAGES.map((message, index) => ({
      ...message,
      id: `older-${batch}-${index + 1}`,
    }))

    setMessages((current) => [...older, ...current])
  }

  function streamReply() {
    streamBatch += 1
    const batch = streamBatch
    const replies: DemoMessage[] = [
      {
        id: `reply-${batch}-1`,
        role: "assistant",
        author: "Assistant",
        time: "10:20",
        text: `Streamed update ${batch}: the queue is holding steady at forty seconds.`,
      },
      {
        id: `reply-${batch}-2`,
        role: "assistant",
        author: "Assistant",
        time: "10:20",
        text: "I will post again if the wait crosses the two minute threshold.",
      },
    ]

    setMessages((current) => [...current, ...replies])
  }

  return (
    <MessageScrollerProvider autoScroll defaultScrollPosition="end">
      <ScrollerDemo
        messages={messages}
        onPrepend={prependOlder}
        onStream={streamReply}
      />
    </MessageScrollerProvider>
  )
}
