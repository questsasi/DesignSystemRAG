import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-sm text-muted-foreground">
        <p>DesignSystem</p>
        <nav aria-label="Footer" className="flex gap-4">
         &copy; All rights are reserved.
        </nav>
      </div>
    </footer>
  )
}
