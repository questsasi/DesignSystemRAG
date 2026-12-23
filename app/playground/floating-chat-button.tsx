"use client"

import * as React from "react"
import {
  ArrowUp02Icon,
  BubbleChatIcon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { Popover } from "radix-ui"

import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { cn } from "@/lib/utils"

const WELCOME_MESSAGE =
  "Hi! I'm your design system assistant. Ask me about components, variants, or how to use them."

const SAMPLE_QUESTIONS = [
  "Which button variants are available?",
  "How do I add an icon to a button?",
  "When should I use a dialog?",
  "How do I show an error on an input?",
  "How does dark mode work?",
]

type ChatMessage = {
  id: number
  text: string
}

export function FloatingChatButton({ className }: { className?: string }) {
  const [open, setOpen] = React.useState(false)
  // Kept here rather than in the panel, so closing it doesn't lose anything.
  const [messages, setMessages] = React.useState<ChatMessage[]>([])
  const [draft, setDraft] = React.useState("")
  const inputRef = React.useRef<HTMLInputElement>(null)

  function sendMessage(text: string) {
    // TODO: send to a chat backend and append its reply.
    setMessages((current) => [...current, { id: current.length, text }])
    inputRef.current?.focus()
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    sendMessage(text)
    setDraft("")
  }

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button
          type="button"
          size="icon-lg"
          aria-label={open ? "Close chat" : "Open chat"}
          className={cn(
            "fixed right-6 bottom-6 z-40 size-14 rounded-full shadow-lg",
            className
          )}
        >
          <HugeiconsIcon
            icon={open ? Cancel01Icon : BubbleChatIcon}
            strokeWidth={2}
            className="size-6"
          />
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          side="top"
          align="end"
          sideOffset={12}
          collisionPadding={16}
          aria-label="Design system assistant"
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            inputRef.current?.focus()
          }}
          // Stay open while the user works with the rest of the page.
          onInteractOutside={(event) => event.preventDefault()}
          className="z-40 flex h-[min(32rem,var(--radix-popover-content-available-height))] w-[min(24rem,calc(100vw-2rem))] origin-(--radix-popover-content-transform-origin) flex-col overflow-hidden rounded-3xl bg-popover text-sm text-popover-foreground shadow-2xl ring-1 ring-foreground/10 duration-100 outline-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <h2 className="border-b px-5 py-4 font-heading text-base font-medium">
            Design system assistant
          </h2>
          <MessageList messages={messages} onSelectSample={sendMessage} />
          <form onSubmit={handleSubmit} className="border-t p-3">
            <InputGroup className="h-11">
              <InputGroupInput
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message"
                aria-label="Message"
                autoComplete="off"
              />
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  type="submit"
                  variant="default"
                  size="icon-sm"
                  aria-label="Send message"
                  disabled={!draft.trim()}
                >
                  <HugeiconsIcon icon={ArrowUp02Icon} strokeWidth={2} />
                </InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </form>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  )
}

function MessageList({
  messages,
  onSelectSample,
}: {
  messages: ChatMessage[]
  onSelectSample: (question: string) => void
}) {
  const listRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    // The list is column-reversed, so 0 is the bottom.
    listRef.current?.scrollTo({ top: 0 })
  }, [messages])

  return (
    <div
      ref={listRef}
      role="log"
      aria-label="Messages"
      tabIndex={0}
      className="flex min-h-0 flex-1 flex-col-reverse overflow-y-auto overscroll-contain p-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset"
    >
      <div className="mb-auto flex flex-col gap-2">
        <p className="max-w-[85%] shrink-0 self-start rounded-2xl rounded-bl-md bg-muted px-3.5 py-2 wrap-anywhere text-foreground">
          {WELCOME_MESSAGE}
        </p>
        {messages.length === 0 && (
          <ul aria-label="Sample questions" className="mt-2 flex flex-col gap-2">
            {SAMPLE_QUESTIONS.map((question) => (
              <li key={question}>
                <Button
                  type="button"
                  variant="outline"
                  className="h-auto min-h-9 max-w-full py-2 text-left whitespace-normal"
                  onClick={() => onSelectSample(question)}
                >
                  {question}
                </Button>
              </li>
            ))}
          </ul>
        )}
        {messages.map((message) => (
          <p
            key={message.id}
            className="max-w-[85%] shrink-0 self-end rounded-2xl rounded-br-md bg-primary px-3.5 py-2 wrap-anywhere text-primary-foreground"
          >
            {message.text}
          </p>
        ))}
      </div>
    </div>
  )
}
