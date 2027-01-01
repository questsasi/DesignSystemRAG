"use client";

import {
  Alert02Icon,
  ArrowRight01Icon,
  InformationCircleIcon,
  Mail01Icon,
  PlusSignIcon,
  Search01Icon,
  TextBoldIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from "@hugeicons/core-free-icons";

import { Accordion } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chart } from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import { CodeBlock } from "@/components/ui/code-block";
import { Combobox } from "@/components/ui/combobox";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { InputGroup } from "@/components/ui/input-group";
import { InputOTP } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Table } from "@/components/ui/table";
import { Tabs } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { Tooltip } from "@/components/ui/tooltip";

export function AccordionDemo() {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue="what"
      items={[
        {
          value: "what",
          title: "What is a design system?",
          content:
            "A shared set of components, tokens and guidelines for building consistent interfaces.",
        },
        {
          value: "theme",
          title: "Can I change the theme?",
          content: "Yes. Edit the CSS variables in globals.css.",
        },
        {
          value: "disabled",
          title: "Disabled item",
          content: "This content cannot be opened.",
          disabled: true,
        },
      ]}
    />
  );
}

export function AlertDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Alert
        icon={InformationCircleIcon}
        title="Update available"
        description="A new version of the library is ready to install."
        action={<Button size="xs" variant="outline" label="Update" />}
      />
      <Alert
        variant="destructive"
        icon={Alert02Icon}
        title="Something went wrong"
        description="Your changes could not be saved. Try again."
      />
    </div>
  );
}

export function BreadcrumbDemo() {
  return (
    <Breadcrumb
      items={[
        { label: "Home", href: "/" },
        { ellipsis: true },
        { label: "Demo" },
      ]}
    />
  );
}

export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button label="Default" />
        <Button variant="secondary" label="Secondary" />
        <Button variant="outline" label="Outline" />
        <Button variant="ghost" label="Ghost" />
        <Button variant="destructive" label="Destructive" />
        <Button variant="link" label="Link" />
        <Button disabled label="Disabled" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="xs" label="Extra small" />
        <Button size="sm" label="Small" />
        <Button label="Default" />
        <Button size="lg" label="Large" />
        <Button
          size="icon"
          variant="outline"
          aria-label="Add"
          icon={PlusSignIcon}
        />
        <Button label="Continue" iconEnd={ArrowRight01Icon} />
      </div>
    </div>
  );
}

export function CardDemo() {
  return (
    <Card
      className="max-w-sm"
      title="Team plan"
      description="For growing product teams."
      action={<Button variant="link" size="sm" label="Details" />}
      content="Unlimited projects, shared libraries and priority support."
      footer={
        <>
          <Button label="Upgrade" />
          <Button variant="outline" label="Compare" />
        </>
      }
    />
  );
}

// Sample data, shown by both the chart and the table.
const visitors = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 173, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

export function ChartDemo() {
  return (
    <figure>
      <figcaption className="mb-3 text-sm text-muted-foreground">
        Visitors per month by device (sample data)
      </figcaption>
      <Chart
        type="bar"
        className="aspect-auto h-64 w-full"
        data={visitors}
        xKey="month"
        xTickFormatter={(month) => month.slice(0, 3)}
        config={{
          desktop: { label: "Desktop", color: "var(--chart-4)" },
          mobile: { label: "Mobile", color: "var(--chart-2)" },
        }}
      />
    </figure>
  );
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-updates" defaultChecked />
        <Label htmlFor="checkbox-updates" text="Email me product updates" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-terms" />
        <Label htmlFor="checkbox-terms" text="Accept terms and conditions" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-invalid" aria-invalid />
        <Label htmlFor="checkbox-invalid" text="Invalid" />
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-disabled" disabled />
        <Label htmlFor="checkbox-disabled" text="Disabled" />
      </div>
    </div>
  );
}

const code = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button variant="outline" label="Click me" />
}
`;

export function CodeBlockDemo() {
  return (
    <div className="flex flex-col gap-4">
      <CodeBlock
        title="example.tsx"
        language="tsx"
        code={code}
        lineNumbers
        lineVariants={{ 4: "highlighted" }}
      />
      <CodeBlock
        size="sm"
        showCopyButton={false}
        code={'<Button label="Save" />\n<Button size="lg" label="Save" />'}
        lineVariants={{ 1: "removed", 2: "added" }}
      />
    </div>
  );
}

const frameworks = ["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt"];

export function ComboboxDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="combobox-single" text="Framework" />
        <Combobox
          id="combobox-single"
          items={frameworks}
          placeholder="Search frameworks"
          emptyText="No frameworks found."
          showClear
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="combobox-multiple" text="Multiple selection" />
        <Combobox
          id="combobox-multiple"
          items={frameworks}
          multiple
          defaultValue={["Next.js", "Astro"]}
          placeholder="Add frameworks"
          emptyText="No frameworks found."
        />
      </div>
    </div>
  );
}

export function DialogDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog
        trigger={<Button variant="outline" label="Edit profile" />}
        title="Edit profile"
        description="Update the name shown on your account."
        content={
          <div className="flex flex-col gap-2">
            <Label htmlFor="dialog-name" text="Name" />
            <Input id="dialog-name" defaultValue="Alex Doe" />
          </div>
        }
        actions={[{ label: "Cancel", variant: "outline" }, { label: "Save" }]}
      />
      <Dialog
        trigger={<Button variant="destructive" label="Delete project" />}
        title="Delete this project?"
        description="This cannot be undone."
        showCloseButton={false}
        actions={[
          { label: "Cancel", variant: "outline" },
          { label: "Delete", variant: "destructive" },
        ]}
      />
    </div>
  );
}

export function InputDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Input type="text" placeholder="Default" aria-label="Default input" />
      <Input type="file" aria-label="File input" />
      <Input
        type="email"
        defaultValue="not-an-email"
        aria-invalid
        aria-label="Invalid input"
      />
      <Input placeholder="Disabled" disabled aria-label="Disabled input" />
    </div>
  );
}

export function InputGroupDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <InputGroup
        placeholder="Search"
        aria-label="Search"
        start={{ icon: Search01Icon }}
        end={{ button: { label: "Go" } }}
      />
      <InputGroup
        placeholder="example.com"
        aria-label="Website"
        start={{ text: "https://" }}
      />
      <InputGroup
        multiline
        placeholder="Ask anything"
        aria-label="Message"
        bottom={[
          { text: "Up to 500 characters" },
          {
            button: {
              label: "Send",
              variant: "default",
              size: "sm",
              className: "ml-auto",
            },
          },
        ]}
      />
    </div>
  );
}

export function InputOTPDemo() {
  return (
    <InputOTP maxLength={6} groupSize={3} aria-label="One-time password" />
  );
}

export function LabelDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Label htmlFor="label-email" icon={Mail01Icon} text="Email address" />
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </div>
  );
}

export function ScrollAreaDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <ScrollArea
        className="h-48 rounded-xl border"
        content={
          <ul className="p-4 text-sm">
            {Array.from({ length: 20 }, (_, index) => (
              <li key={index} className="border-b py-2 last:border-b-0">
                Release 1.{20 - index}.0
              </li>
            ))}
          </ul>
        }
      />
      <ScrollArea
        className="min-w-0 self-start rounded-xl border whitespace-nowrap"
        orientation="horizontal"
        content={
          <div className="flex w-max gap-3 p-4">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="flex size-24 items-center justify-center rounded-lg bg-muted text-sm"
              >
                Item {index + 1}
              </div>
            ))}
          </div>
        }
      />
    </div>
  );
}

export function SelectDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select
        className="w-48"
        aria-label="Food"
        placeholder="Select a food"
        options={[
          {
            label: "Fruits",
            options: [
              { value: "apple", label: "Apple" },
              { value: "banana", label: "Banana" },
            ],
          },
          {
            label: "Vegetables",
            options: [
              { value: "carrot", label: "Carrot" },
              { value: "leek", label: "Leek (sold out)", disabled: true },
            ],
          },
        ]}
      />
      <Select
        size="sm"
        aria-label="Period"
        defaultValue="week"
        position="popper"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
      <Select
        disabled
        aria-label="Disabled select"
        placeholder="Disabled"
        options={[]}
      />
    </div>
  );
}

export function SeparatorDemo() {
  return (
    <div className="max-w-sm text-sm">
      <p>Horizontal separator below</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Source</span>
        <Separator orientation="vertical" />
        <span>Support</span>
      </div>
    </div>
  );
}

export function TableDemo() {
  const desktop = visitors.reduce((sum, row) => sum + row.desktop, 0);
  const mobile = visitors.reduce((sum, row) => sum + row.mobile, 0);

  return (
    <Table
      caption="The same sample data as the chart."
      rowKey="month"
      columns={[
        { key: "month", header: "Month", className: "font-medium" },
        { key: "desktop", header: "Desktop", align: "right" },
        { key: "mobile", header: "Mobile", align: "right" },
      ]}
      rows={visitors}
      footer={{ month: "Total", desktop, mobile }}
    />
  );
}

export function TabsDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {(["default", "line"] as const).map((variant) => (
        <Tabs
          key={variant}
          variant={variant}
          defaultValue="account"
          items={[
            {
              value: "account",
              label: "Account",
              content: <p className="py-2">Manage your account details.</p>,
            },
            {
              value: "password",
              label: "Password",
              content: <p className="py-2">Change your password.</p>,
            },
            {
              value: "billing",
              label: "Billing",
              content: null,
              disabled: true,
            },
          ]}
        />
      ))}
    </div>
  );
}

export function TextareaDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-3">
      <Textarea placeholder="Write a message" aria-label="Message" />
      <Textarea placeholder="Disabled" disabled aria-label="Disabled message" />
    </div>
  );
}

export function ToggleDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle aria-label="Bold" defaultPressed icon={TextBoldIcon} />
      <Toggle variant="outline" aria-label="Italic" icon={TextItalicIcon} />
      <Toggle
        variant="outline"
        size="lg"
        icon={TextUnderlineIcon}
        label="Underline"
      />
      <Toggle size="sm" disabled label="Disabled" />
    </div>
  );
}

export function TooltipDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip
          key={side}
          side={side}
          trigger={
            <Button variant="outline" className="capitalize" label={side} />
          }
          content={`Tooltip on the ${side}`}
        />
      ))}
    </div>
  );
}
