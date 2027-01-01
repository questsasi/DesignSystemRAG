"use client"

import * as React from "react"
import { cn } from "cn"
import { OTPInput, OTPInputContext } from "input-otp"
import { HugeiconsIcon } from "@hugeicons/react"
import { MinusSignIcon } from "@hugeicons/core-free-icons"

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center rounded-4xl has-aria-invalid:border-destructive has-aria-invalid:ring-[3px] has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const inputOTPContext = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-9 items-center justify-center border-y border-r border-input bg-input/30 text-sm transition-all outline-none first:rounded-l-4xl first:border-l last:rounded-r-4xl aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:border-ring data-[active=true]:ring-[3px] data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:border-destructive data-[active=true]:aria-invalid:ring-destructive/20 dark:data-[active=true]:aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-4 w-px animate-caret-blink bg-foreground duration-1000" />
        </div>
      )}
    </div>
  )
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className="flex items-center [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} />
    </div>
  )
}

type InputOTPProps = Omit<
  React.ComponentProps<typeof OTPInput>,
  "children" | "render" | "maxLength"
> & {
  /** The number of characters. */
  maxLength: number
  /** Puts a separator after every this many characters. */
  groupSize?: number
}

function InputOTP({
  maxLength,
  groupSize = maxLength,
  className,
  containerClassName,
  ...props
}: InputOTPProps) {
  const size = Math.max(1, groupSize)
  const starts = Array.from(
    { length: Math.ceil(maxLength / size) },
    (_, group) => group * size
  )

  return (
    <OTPInput
      data-slot="input-otp"
      maxLength={maxLength}
      containerClassName={cn(
        "cn-input-otp flex items-center has-disabled:opacity-50",
        containerClassName
      )}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    >
      {starts.map((start) => (
        <React.Fragment key={start}>
          {start > 0 && <InputOTPSeparator />}
          <InputOTPGroup>
            {Array.from(
              { length: Math.min(size, maxLength - start) },
              (_, index) => (
                <InputOTPSlot
                  key={index}
                  index={start + index}
                  aria-invalid={props["aria-invalid"]}
                />
              )
            )}
          </InputOTPGroup>
        </React.Fragment>
      ))}
    </OTPInput>
  )
}

export { InputOTP }
