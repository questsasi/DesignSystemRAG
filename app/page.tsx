import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="mx-auto flex max-w-5xl px-6 py-10">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        
        <div className="font-mono text-xs text-muted-foreground">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </main>
  )
}
