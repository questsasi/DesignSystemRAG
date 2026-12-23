import type { Metadata } from "next"

import { FloatingChatButton } from "@/app/playground/floating-chat-button"

export const metadata: Metadata = {
  title: "Playground",
  description: "A space to try out components.",
}

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-heading text-3xl font-semibold">Playground</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        A space to try out components.
      </p>
      <FloatingChatButton />
    </main>
  )
}
