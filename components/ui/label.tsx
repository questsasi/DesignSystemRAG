"use client"

import * as React from "react"
import { cn } from "cn"
import { Label as LabelPrimitive } from "radix-ui"
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"

type LabelProps = Omit<
  React.ComponentProps<typeof LabelPrimitive.Root>,
  "children" | "asChild"
> & {
  text: React.ReactNode
  icon?: IconSvgElement
}

function Label({ text, icon, className, ...props }: LabelProps) {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      )}
      {...props}
    >
      {icon && <HugeiconsIcon icon={icon} strokeWidth={2} className="size-4" />}
      {text}
    </LabelPrimitive.Root>
  )
}

export { Label }
