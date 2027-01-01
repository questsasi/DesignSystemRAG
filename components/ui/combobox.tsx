"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { InputGroup } from "@/components/ui/input-group"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowDown01Icon, Cancel01Icon, Tick02Icon } from "@hugeicons/core-free-icons"

function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >) {
  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          data-slot="combobox-content"
          data-chips={!!anchor}
          className={cn("group/combobox-content max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-2xl text-popover-foreground shadow-2xl ring-1 ring-foreground/5 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-9 *:data-[slot=input-group]:border-none *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 animate-none! relative bg-popover/70 before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:backdrop-blur-2xl before:backdrop-saturate-150 **:data-[slot$=-item]:focus:bg-foreground/10 **:data-[slot$=-item]:data-highlighted:bg-foreground/10 **:data-[slot$=-separator]:bg-foreground/5 **:data-[slot$=-trigger]:focus:bg-foreground/10 **:data-[slot$=-trigger]:aria-expanded:bg-foreground/10! **:data-[variant=destructive]:focus:bg-foreground/10! **:data-[variant=destructive]:text-accent-foreground! **:data-[variant=destructive]:**:text-accent-foreground!", className )}
          {...props}
        />
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto overscroll-contain p-1 data-empty:p-0",
        className
      )}
      {...props}
    />
  )
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-2.5 rounded-xl py-2 pr-8 pl-3 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <HugeiconsIcon icon={Tick02Icon} strokeWidth={2} className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  )
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn("px-3.5 py-2.5 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex",
        className
      )}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-border/50", className)}
      {...props}
    />
  )
}

function ComboboxChips({
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-9 flex-wrap items-center gap-1.5 rounded-4xl border border-input bg-input/30 bg-clip-padding px-2.5 py-1.5 text-sm transition-colors focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-[3px] has-aria-invalid:ring-destructive/20 has-data-[slot=combobox-chip]:px-1.5 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40",
        className
      )}
      {...props}
    />
  )
}

function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex h-[calc(--spacing(5.5))] w-fit items-center justify-center gap-1 rounded-4xl bg-muted-foreground/10 px-2 text-xs font-medium whitespace-nowrap text-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0",
        className
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          render={<Button variant="ghost" size="icon-xs" icon={Cancel01Icon} />}
          aria-label="Remove"
          className="-ml-1 opacity-50 hover:opacity-100"
          data-slot="combobox-chip-remove"
        />
      )}
    </ComboboxPrimitive.Chip>
  )
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn("min-w-16 flex-1 outline-none", className)}
      {...props}
    />
  )
}

type ComboboxOption =
  | string
  | { value: string; label: string; disabled?: boolean }

type ComboboxOptionGroup<Option> = { label: string; items: Option[] }

type ComboboxProps<
  Option extends ComboboxOption,
  Multiple extends boolean | undefined,
> = Omit<
  ComboboxPrimitive.Root.Props<Option, Multiple>,
  "children" | "items"
> & {
  items: Option[] | ComboboxOptionGroup<Option>[]
  placeholder?: string
  emptyText?: React.ReactNode
  /** Single selection only. */
  showTrigger?: boolean
  /** Single selection only. */
  showClear?: boolean
  className?: string
  "aria-label"?: string
  "aria-invalid"?: boolean
}

function getOptionValue(option: ComboboxOption) {
  return typeof option === "string" ? option : option.value
}

function getOptionLabel(option: ComboboxOption) {
  return typeof option === "string" ? option : option.label
}

function Combobox<
  Option extends ComboboxOption,
  Multiple extends boolean | undefined = false,
>({
  items,
  id,
  placeholder,
  emptyText = "No results found.",
  showTrigger = true,
  showClear = false,
  className,
  "aria-label": ariaLabel,
  "aria-invalid": ariaInvalid,
  ...props
}: ComboboxProps<Option, Multiple>) {
  const anchor = React.useRef<HTMLDivElement | null>(null)
  const inputProps = {
    id,
    "aria-label": ariaLabel,
    "aria-invalid": ariaInvalid,
  }

  function renderOption(option: Option) {
    return (
      <ComboboxItem
        key={getOptionValue(option)}
        value={option}
        disabled={typeof option === "object" && option.disabled}
      >
        {getOptionLabel(option)}
      </ComboboxItem>
    )
  }

  return (
    <ComboboxPrimitive.Root<Option, Multiple>
      items={items as Option[]}
      isItemEqualToValue={(a, b) => getOptionValue(a) === getOptionValue(b)}
      {...props}
    >
      {props.multiple ? (
        <ComboboxChips ref={anchor} className={className}>
          <ComboboxPrimitive.Value>
            {(selected: Option[]) => (
              <>
                {selected.map((option) => (
                  <ComboboxChip
                    key={getOptionValue(option)}
                    aria-label={getOptionLabel(option)}
                  >
                    {getOptionLabel(option)}
                  </ComboboxChip>
                ))}
                <ComboboxChipsInput
                  {...inputProps}
                  placeholder={selected.length ? "" : placeholder}
                />
              </>
            )}
          </ComboboxPrimitive.Value>
        </ComboboxChips>
      ) : (
        <ComboboxPrimitive.Input
          {...inputProps}
          placeholder={placeholder}
          render={
            <InputGroup
              className={cn("w-auto", className)}
              end={
                <>
                  {showTrigger && (
                    <ComboboxPrimitive.Trigger
                      data-slot="combobox-trigger"
                      aria-label="Show options"
                      className="shadow-none group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent [&_svg]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4"
                      render={
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          icon={ArrowDown01Icon}
                        />
                      }
                    />
                  )}
                  {showClear && (
                    <ComboboxPrimitive.Clear
                      data-slot="combobox-clear"
                      aria-label="Clear"
                      className="shadow-none [&_svg:not([class*='size-'])]:size-4"
                      render={
                        <Button
                          variant="ghost"
                          size="icon-xs"
                          icon={Cancel01Icon}
                        />
                      }
                    />
                  )}
                </>
              }
            />
          }
        />
      )}
      <ComboboxContent anchor={props.multiple ? anchor : undefined}>
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(item: Option | ComboboxOptionGroup<Option>, index: number) =>
            typeof item === "object" && "items" in item ? (
              <ComboboxGroup key={item.label} items={item.items}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxLabel>{item.label}</ComboboxLabel>
                <ComboboxPrimitive.Collection>
                  {renderOption}
                </ComboboxPrimitive.Collection>
              </ComboboxGroup>
            ) : (
              renderOption(item)
            )
          }
        </ComboboxList>
      </ComboboxContent>
    </ComboboxPrimitive.Root>
  )
}

export { Combobox }
