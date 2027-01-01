"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  GithubIcon,
  Linkedin01Icon,
  Moon02Icon,
  Sun03Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

const links = [
  { href: "/demo", label: "Components" },
  { href: "/playground", label: "Playground" },
]

const socials = [
  {
    href: "https://www.linkedin.com/in/questsasi/",
    label: "Sasikumar on LinkedIn",
    icon: Linkedin01Icon,
  },
  {
    href: "https://github.com/questsasi",
    label: "Sasikumar on GitHub",
    icon: GithubIcon,
  },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 h-14 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center gap-6 px-6">
        <Link href="/" className="font-heading font-semibold">
          DesignSystem
        </Link>

        <nav aria-label="Main" className="flex items-center gap-4 text-sm">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <span className="hidden text-sm font-medium sm:inline">Sasikumar</span>
          {socials.map(({ href, label, icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <HugeiconsIcon icon={icon} className="size-4" />
            </a>
          ))}

          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Toggle dark mode"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            // Swapped in CSS: the theme isn't known during server rendering.
            label={
              <>
                <HugeiconsIcon icon={Moon02Icon} className="dark:hidden" />
                <HugeiconsIcon icon={Sun03Icon} className="hidden dark:block" />
              </>
            }
          />
        </div>
      </div>
    </header>
  )
}
