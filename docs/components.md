# Component reference

The props, variants and behavior of every component in [`components/ui`](../components/ui). To see them running, start the app and open `/demo`.

| Type | Components |
| --- | --- |
| Actions | [Button](#button), [Toggle](#toggle) |
| Forms | [Checkbox](#checkbox), [Combobox](#combobox), [Input](#input), [InputGroup](#inputgroup), [InputOTP](#inputotp), [Label](#label), [Select](#select), [Textarea](#textarea) |
| Content | [Accordion](#accordion), [Alert](#alert), [Card](#card), [Chart](#chart), [CodeBlock](#codeblock), [Table](#table) |
| Navigation | [Breadcrumb](#breadcrumb), [Tabs](#tabs) |
| Overlays | [Dialog](#dialog), [Tooltip](#tooltip) |
| Layout | [ScrollArea](#scrollarea), [Separator](#separator) |

## Shared conventions

- **One export per file.** Import each component from its own file, such as `@/components/ui/button`.
- **Props only.** Components don't accept JSX children. Text, items and nested elements are passed as props.
- **Other props are passed through.** The tables list each component's main props. Attributes such as `id`, `aria-label` and event handlers also work, and go to the root element unless the component's section says otherwise.
- **`className` adds to the default styles.** It applies to the root element unless the section says otherwise.
- **Icons are Hugeicons data, not elements.** Import one from `@hugeicons/core-free-icons` and pass it directly: `icon={PlusSignIcon}`.
- **Invalid fields use `aria-invalid`.** It gives form fields a red border and ring. No component renders an error message.
- **State can be controlled or uncontrolled.** Use `defaultValue`, `defaultOpen`, `defaultChecked` or `defaultPressed` to set only the starting state. Use `value`, `open`, `checked` or `pressed` with the matching change handler to manage it yourself.

In the tables, a dash under Default means the prop is optional and has no default.

## Accordion

A list of titled sections that expand and collapse. Source: [`accordion.tsx`](../components/ui/accordion.tsx)

```tsx
import { Accordion } from "@/components/ui/accordion"

<Accordion
  type="single"
  collapsible
  defaultValue="theme"
  items={[
    {
      value: "theme",
      title: "Can I change the theme?",
      content: "Yes. Edit the CSS variables in globals.css.",
    },
    { value: "billing", title: "Billing", content: "Not available.", disabled: true },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value, title, content, disabled? }[]` | Required | The sections. Each `value` must be unique. |
| `type` | `"single" \| "multiple"` | Required | Whether one or several sections can be open at once. |
| `collapsible` | `boolean` | `false` | With `type="single"`, lets the open section be closed. |
| `defaultValue`, `value` | `string`, or `string[]` for `multiple` | – | The open section or sections. |
| `onValueChange` | `(value) => void` | – | Called when the open sections change. |

## Alert

An inline message with an optional icon and action. Source: [`alert.tsx`](../components/ui/alert.tsx)

```tsx
import { Alert02Icon } from "@hugeicons/core-free-icons"
import { Alert } from "@/components/ui/alert"

<Alert
  variant="destructive"
  icon={Alert02Icon}
  title="Something went wrong"
  description="Your changes could not be saved. Try again."
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | Required | The main message. |
| `description` | `ReactNode` | – | Supporting text below the title. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` shows the text and icon in red. |
| `icon` | Hugeicons icon | – | Shown before the text. |
| `action` | `ReactNode` | – | An element in the top-right corner, such as a small Button. |

The root element has `role="alert"`. There is no success or warning variant.

## Breadcrumb

The path from the root to the current page. Source: [`breadcrumb.tsx`](../components/ui/breadcrumb.tsx)

```tsx
import { Breadcrumb } from "@/components/ui/breadcrumb"

<Breadcrumb
  items={[{ label: "Home", href: "/" }, { ellipsis: true }, { label: "Demo" }]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `({ label, href? } \| { ellipsis: true })[]` | Required | The path in order, starting from the root. |

- The last item is the current page, so it is never a link, even with an `href`.
- Earlier items with an `href` are Next.js links. Those without one are plain text.
- `{ ellipsis: true }` stands for skipped levels. It is only an icon and can't be clicked.

## Button

A button, or a link that looks like one. Source: [`button.tsx`](../components/ui/button.tsx)

```tsx
import { ArrowRight01Icon, PlusSignIcon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"

<Button variant="outline" label="Save" />
<Button label="Continue" iconEnd={ArrowRight01Icon} />
<Button size="icon" icon={PlusSignIcon} aria-label="Add" />
<Button href="/demo" label="Components" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | – | The button text. For an icon-only button, leave it out and set `aria-label`. |
| `variant` | `"default" \| "outline" \| "secondary" \| "ghost" \| "destructive" \| "link"` | `"default"` | The visual style. |
| `size` | See below | `"default"` | The height, padding and icon size. |
| `icon` | Hugeicons icon | – | Shown before the label. |
| `iconEnd` | Hugeicons icon | – | Shown after the label. |
| `href` | `string` | – | Renders a Next.js `Link` instead of a `<button>`. |

| Height | With a label | Icon only (square) |
| --- | --- | --- |
| 24px | `xs` | `icon-xs` |
| 32px | `sm` | `icon-sm` |
| 36px | `default` | `icon` |
| 40px | `lg` | `icon-lg` |

- `variant="link"` only changes the appearance to a text link. To navigate, use `href`.
- `disabled` doesn't disable a button that has an `href`, because it renders a link.
- Inside a form, a button submits by default. Set `type="button"` to prevent that.

## Card

A container with optional header, content and footer areas. Source: [`card.tsx`](../components/ui/card.tsx)

```tsx
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

<Card
  className="max-w-sm"
  title="Team plan"
  description="For growing product teams."
  content="Unlimited projects, shared libraries and priority support."
  footer={<Button label="Upgrade" />}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | – | The heading text. |
| `description` | `ReactNode` | – | Supporting text below the title. |
| `action` | `ReactNode` | – | An element at the right of the header. |
| `media` | `ReactNode` | – | An `<img>` shown edge to edge at the top. |
| `content` | `ReactNode` | – | The body. |
| `footer` | `ReactNode` | – | Elements in a row at the bottom, usually buttons. |
| `size` | `"default" \| "sm"` | `"default"` | `sm` reduces the padding and gaps from 24px to 16px. |

Areas you leave out are not rendered.

## Chart

A bar, line or area chart, built on Recharts. Source: [`chart.tsx`](../components/ui/chart.tsx)

```tsx
import { Chart } from "@/components/ui/chart"

<Chart
  type="bar"
  className="aspect-auto h-64 w-full"
  xKey="month"
  data={[
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
  ]}
  config={{
    desktop: { label: "Desktop", color: "var(--chart-4)" },
    mobile: { label: "Mobile", color: "var(--chart-2)" },
  }}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `object[]` | Required | One object per point on the x-axis. |
| `xKey` | A field name in `data` | Required | The field for the x-axis. |
| `config` | `Record<string, { label?, icon?, color? \| theme? }>` | Required | One entry per series. Each key is the field in `data` to plot. |
| `type` | `"bar" \| "line" \| "area"` | `"bar"` | The chart type, used for every series. |
| `xTickFormatter` | `(value, index) => string` | – | Changes the x-axis labels, for example to shorten them. |
| `showGrid` | `boolean` | `true` | Shows horizontal grid lines. |
| `showYAxis` | `boolean` | `true` | Shows the y-axis. |
| `showTooltip` | `boolean` | `true` | Shows values on hover. |
| `showLegend` | `boolean` | `true` | Shows the legend. |

- Give every series either a `color` or a `theme`. To use different colors in light and dark mode, set `theme: { light: "...", dark: "..." }`. You can't set both.
- The theme provides five chart colors, `--chart-1` to `--chart-5`.
- Series keys become CSS variable names (`--color-<key>`), so don't use spaces in them.
- The chart has a 16:9 aspect ratio by default. For a fixed height, use `className="aspect-auto h-64 w-full"`.

## Checkbox

A checkbox with an optional label. Source: [`checkbox.tsx`](../components/ui/checkbox.tsx)

```tsx
import { Checkbox } from "@/components/ui/checkbox"

<Checkbox defaultChecked label="Email me product updates" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | – | Text beside the checkbox. Without it, set `aria-label`. |
| `defaultChecked`, `checked` | `boolean \| "indeterminate"` | – | The checked state. |
| `onCheckedChange` | `(checked) => void` | – | Called when the state changes. |
| `disabled` | `boolean` | `false` | Prevents interaction. |

- The label is connected to the checkbox for you. You don't need to set an `id`.
- `className` and other props go to the checkbox itself, not to the wrapper around it and its label.
- `indeterminate` shows the same tick icon as checked.

## CodeBlock

Code with syntax highlighting and a copy button. Source: [`code-block.tsx`](../components/ui/code-block.tsx)

```tsx
import { CodeBlock } from "@/components/ui/code-block"

<CodeBlock
  title="example.ts"
  language="ts"
  code={"const a = 1\nconst b = 2"}
  lineNumbers
  lineVariants={{ 2: "highlighted" }}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | Required | The code to show. |
| `language` | `string` | `"text"` | The language to highlight. |
| `title` | `ReactNode` | – | Shown above the code, usually a file name. |
| `footer` | `ReactNode` | – | Shown below the code. |
| `variant` | `"default" \| "destructive"` | `"default"` | `destructive` uses a red border and text. |
| `size` | `"default" \| "sm"` | `"default"` | `sm` uses smaller text and padding. |
| `showCopyButton` | `boolean` | `true` | Shows the copy button. Without a `title`, it appears on hover or focus, and always on touch screens. |
| `lineNumbers` | `boolean` | `false` | Shows line numbers. |
| `startLine` | `number` | `1` | The first line number. |
| `wrap` | `boolean` | `false` | Wraps long lines instead of scrolling. |
| `lineVariants` | `Record<number, "default" \| "added" \| "removed" \| "highlighted">` | – | Styles individual lines. |

- `lineVariants` always counts from 1, even when `startLine` is different.
- Supported languages are `bash`, `css`, `diff`, `html`, `javascript`, `json`, `jsx`, `markdown`, `python`, `sql`, `tsx`, `typescript`, `yaml` and `ansi`. Short names such as `js`, `ts`, `py`, `md`, `sh` and `yml` also work.
- Any other language shows as plain text. To add one, edit `languages` in [`lib/highlighter.tsx`](../lib/highlighter.tsx).

## Combobox

A text field that filters a list of options, for choosing one or several. Source: [`combobox.tsx`](../components/ui/combobox.tsx)

```tsx
import { Combobox } from "@/components/ui/combobox"

<Combobox
  aria-label="Frameworks"
  items={["Next.js", "Remix", "Astro"]}
  multiple
  defaultValue={["Next.js"]}
  placeholder="Add frameworks"
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | Options, or groups of `{ label, items }` | Required | An option is a `string` or `{ value, label, disabled? }`. |
| `multiple` | `boolean` | `false` | Allows several selections, shown as removable chips. |
| `defaultValue`, `value` | An option, or an array of options for `multiple` | – | The selection. |
| `onValueChange` | `(value, eventDetails) => void` | – | Called when the selection changes. |
| `placeholder` | `string` | – | Shown when the field is empty. |
| `emptyText` | `ReactNode` | `"No results found."` | Shown when nothing matches. |
| `showTrigger` | `boolean` | `true` | Shows the arrow button. Single selection only. |
| `showClear` | `boolean` | `false` | Shows a clear button once something is selected. Single selection only. |
| `disabled` | `boolean` | `false` | Prevents interaction. |

- When options are objects, `value` and `onValueChange` use the whole object, not just its `value` string.
- `id`, `aria-label` and `aria-invalid` go to the text field. `className` goes to the box around it.
- Other props go to the [Base UI Combobox](https://base-ui.com/react/components/combobox) root. Unlike in most components, arbitrary HTML attributes aren't accepted.

## Dialog

A window that opens over the page. Source: [`dialog.tsx`](../components/ui/dialog.tsx)

```tsx
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"

<Dialog
  trigger={<Button variant="destructive" label="Delete project" />}
  title="Delete this project?"
  description="This cannot be undone."
  actions={[
    { label: "Cancel", variant: "outline" },
    { label: "Delete", variant: "destructive" },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | Required | The heading. |
| `description` | `ReactNode` | – | Supporting text below the title. |
| `trigger` | `ReactElement` | – | The element that opens the dialog, usually a Button. Leave it out if you control `open`. |
| `content` | `ReactNode` | – | The body, such as form fields. |
| `actions` | Button props with an optional `closes` | – | The footer buttons. |
| `showCloseButton` | `boolean` | `true` | Shows the X button in the corner. |
| `defaultOpen`, `open` | `boolean` | – | Whether the dialog is open. |
| `onOpenChange` | `(open) => void` | – | Called when the dialog opens or closes. |
| `modal` | `boolean` | `true` | Blocks interaction with the rest of the page while open. |

- Every action closes the dialog when pressed. To keep it open, for example while saving, set `closes: false` on that action.
- `className` and other props go to the dialog window.

## Input

A single-line text field. Source: [`input.tsx`](../components/ui/input.tsx)

```tsx
import { Input } from "@/components/ui/input"

<Input type="email" placeholder="you@example.com" aria-label="Email" />
<Input defaultValue="not-an-email" aria-invalid aria-label="Email" />
```

Input has no props of its own. It accepts every standard `<input>` attribute, including `type="file"`. It fills the width of its container and is 36px tall.

## InputGroup

A text field with icons, text or buttons attached. Source: [`input-group.tsx`](../components/ui/input-group.tsx)

```tsx
import { Search01Icon } from "@hugeicons/core-free-icons"
import { InputGroup } from "@/components/ui/input-group"

<InputGroup
  aria-label="Search"
  placeholder="Search"
  start={{ icon: Search01Icon }}
  end={{ button: { label: "Go" } }}
/>
<InputGroup
  multiline
  aria-label="Message"
  bottom={[
    { text: "Up to 500 characters" },
    { button: { label: "Send", variant: "default", className: "ml-auto" } },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `start`, `end` | Add-on | – | Shown before or after the field, on the same line. |
| `top`, `bottom` | Add-on | – | Shown in a row above or below the field. |
| `multiline` | `boolean` | `false` | Uses a Textarea instead of an Input. |

An add-on is one of these items, an array of them, or your own element:

| Item | Shows |
| --- | --- |
| `{ icon }` | A Hugeicons icon |
| `{ text }` | Muted text |
| `{ button }` | A Button, configured with Button props |

- Add-on buttons default to `variant="ghost"`, `size="xs"` and `type="button"`. Their sizes are `xs`, `sm`, `icon-xs` and `icon-sm`.
- `className` goes to the group. Every other prop goes to the field.

## InputOTP

A one-time code field with a box for each character. Source: [`input-otp.tsx`](../components/ui/input-otp.tsx)

```tsx
import { InputOTP } from "@/components/ui/input-otp"

<InputOTP maxLength={6} groupSize={3} aria-label="One-time password" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `maxLength` | `number` | Required | The number of characters. |
| `groupSize` | `number` | `maxLength` | Adds a separator after every this many characters. |
| `value` | `string` | – | The code, when controlled. |
| `onChange` | `(value: string) => void` | – | Called with the new code, not with an event. |
| `onComplete` | `(value: string) => void` | – | Called when every box is filled. |
| `containerClassName` | `string` | – | Styles the visible row of boxes. |

`className` goes to the underlying input, which isn't visible. To style the row, use `containerClassName`.

## Label

A label for a form field. Source: [`label.tsx`](../components/ui/label.tsx)

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<Label htmlFor="email" text="Email address" />
<Input id="email" type="email" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `ReactNode` | Required | The label text. |
| `htmlFor` | `string` | – | The `id` of the field it describes. |
| `icon` | Hugeicons icon | – | Shown before the text. |

Checkbox has its own `label` prop and doesn't need a separate Label.

## ScrollArea

A scrollable region with styled scrollbars. Source: [`scroll-area.tsx`](../components/ui/scroll-area.tsx)

```tsx
import { ScrollArea } from "@/components/ui/scroll-area"

<ScrollArea
  className="h-48 rounded-xl border"
  content={<div className="h-96 p-4">Tall content</div>}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `ReactNode` | Required | What scrolls. |
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Which scrollbars are available. |

To scroll vertically, the area needs a limited height, such as `h-48`. To scroll horizontally, the content must be wider than the area, for example with `w-max`.

## Select

A menu for choosing one option. Source: [`select.tsx`](../components/ui/select.tsx)

```tsx
import { Select } from "@/components/ui/select"

<Select
  aria-label="Food"
  className="w-48"
  placeholder="Select a food"
  options={[
    { label: "Fruits", options: [{ value: "apple", label: "Apple" }] },
    { label: "Vegetables", options: [{ value: "leek", label: "Leek", disabled: true }] },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | Options, or groups of `{ label, options }` | Required | An option is `{ value, label, disabled? }`. Don't mix options and groups. |
| `placeholder` | `ReactNode` | – | Shown when nothing is selected. |
| `defaultValue`, `value` | `string` | – | The `value` of the selected option. |
| `onValueChange` | `(value: string) => void` | – | Called when the selection changes. |
| `size` | `"default" \| "sm"` | `"default"` | 36px or 32px tall. |
| `position` | `"item-aligned" \| "popper"` | `"item-aligned"` | `item-aligned` opens the menu over the field, lined up with the selected option. `popper` opens it next to the field. |
| `disabled`, `required`, `name` | – | – | Standard form behavior. |

- An option's `value` can't be an empty string.
- `className`, `id` and `aria-*` attributes go to the field that opens the menu.

## Separator

A thin dividing line. Source: [`separator.tsx`](../components/ui/separator.tsx)

```tsx
import { Separator } from "@/components/ui/separator"

<Separator className="my-4" />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | The direction of the line. |
| `decorative` | `boolean` | `true` | Hides the line from screen readers. Set to `false` if it conveys structure. |

A vertical separator takes its height from its flex container, such as `<div className="flex h-5">`.

## Table

A table built from column definitions and rows of data. Source: [`table.tsx`](../components/ui/table.tsx)

```tsx
import { Table } from "@/components/ui/table"

<Table
  caption="Visitors by device"
  rowKey="month"
  columns={[
    { key: "month", header: "Month", className: "font-medium" },
    { key: "desktop", header: "Desktop", align: "right" },
    {
      key: "mobile",
      header: "Mobile",
      align: "right",
      render: (row) => row.mobile.toLocaleString(),
    },
  ]}
  rows={[
    { month: "January", desktop: 186, mobile: 80 },
    { month: "February", desktop: 305, mobile: 200 },
  ]}
  footer={{ month: "Total", desktop: 491, mobile: 280 }}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | Column[] | Required | The columns, in order. See below. |
| `rows` | `object[]` | Required | The data, one object per row. |
| `rowKey` | A field name in `rows` | Row position | The field that uniquely identifies a row. Set it if rows can be reordered, added or removed. |
| `caption` | `ReactNode` | – | Text below the table. |
| `footer` | Values by column key | – | A single footer row, usually totals. You calculate the values. |

Each column has these fields:

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `key` | A field name in `rows` | Required | The field to show. |
| `header` | `ReactNode` | Required | The column heading. |
| `align` | `"left" \| "center" \| "right"` | `"left"` | Aligns the heading, cells and footer. |
| `className` | `string` | – | Styles the column's body cells only. |
| `render` | `(row) => ReactNode` | – | Shows something other than the plain value. |

A table wider than its container scrolls horizontally. Sorting, filtering and pagination aren't built in.

## Tabs

Panels that share one space, with one shown at a time. Source: [`tabs.tsx`](../components/ui/tabs.tsx)

```tsx
import { Tabs } from "@/components/ui/tabs"

<Tabs
  defaultValue="account"
  items={[
    { value: "account", label: "Account", content: "Manage your account." },
    { value: "password", label: "Password", content: "Change your password." },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ value, label, content, disabled? }[]` | Required | The tabs, in order. Each `value` must be unique. |
| `defaultValue`, `value` | `string` | – | The selected tab. If you set neither, no panel is shown at first. |
| `onValueChange` | `(value: string) => void` | – | Called when the selected tab changes. |
| `variant` | `"default" \| "line"` | `"default"` | `default` has a filled background. `line` underlines the selected tab. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | `vertical` puts the tabs beside the panel. |

## Textarea

A multi-line text field. Source: [`textarea.tsx`](../components/ui/textarea.tsx)

```tsx
import { Textarea } from "@/components/ui/textarea"

<Textarea placeholder="Write a message" aria-label="Message" />
```

Textarea has no props of its own. It accepts every standard `<textarea>` attribute. It grows with its content from a minimum height of 64px, and users can't resize it by dragging.

## Toggle

A button that switches between on and off. Source: [`toggle.tsx`](../components/ui/toggle.tsx)

```tsx
import { TextBoldIcon } from "@hugeicons/core-free-icons"
import { Toggle } from "@/components/ui/toggle"

<Toggle aria-label="Bold" defaultPressed icon={TextBoldIcon} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `ReactNode` | – | The text. For an icon-only toggle, leave it out and set `aria-label`. |
| `icon` | Hugeicons icon | – | Shown before the label. |
| `defaultPressed`, `pressed` | `boolean` | – | Whether it is on. |
| `onPressedChange` | `(pressed: boolean) => void` | – | Called when it is switched. |
| `variant` | `"default" \| "outline"` | `"default"` | `outline` adds a border. |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | 32px, 36px or 40px tall. |
| `disabled` | `boolean` | `false` | Prevents interaction. |

## Tooltip

A short hint shown when an element is hovered or focused. Source: [`tooltip.tsx`](../components/ui/tooltip.tsx)

```tsx
import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"

<Tooltip
  side="right"
  trigger={<Button variant="outline" label="Archive" />}
  content="Move to the archive"
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `trigger` | `ReactElement` | Required | The element the tooltip describes, usually a Button. |
| `content` | `ReactNode` | Required | The hint. |
| `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | The preferred side. It flips if there isn't enough room. |
| `delayDuration` | `number` | `0` | Milliseconds to wait before opening on hover. |
| `defaultOpen`, `open` | `boolean` | – | Whether the tooltip is shown. |
| `onOpenChange` | `(open: boolean) => void` | – | Called when it opens or closes. |

`className` and other props go to the tooltip bubble. No provider is needed around the app.
