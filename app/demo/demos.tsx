"use client";

import * as React from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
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
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { Checkbox } from "@/components/ui/checkbox";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/components/ui/combobox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useHighlightedCode } from "@/hooks/use-highlighted-code";

export function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="what">
      <AccordionItem value="what">
        <AccordionTrigger>What is a design system?</AccordionTrigger>
        <AccordionContent>
          A shared set of components, tokens and guidelines for building
          consistent interfaces.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="theme">
        <AccordionTrigger>Can I change the theme?</AccordionTrigger>
        <AccordionContent>
          Yes. Edit the CSS variables in globals.css.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="disabled" disabled>
        <AccordionTrigger>Disabled item</AccordionTrigger>
        <AccordionContent>This content cannot be opened.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export function AlertDemo() {
  return (
    <div className="flex flex-col gap-4">
      <Alert>
        <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
        <AlertTitle>Update available</AlertTitle>
        <AlertDescription>
          A new version of the library is ready to install.
        </AlertDescription>
        <AlertAction>
          <Button size="xs" variant="outline">
            Update
          </Button>
        </AlertAction>
      </Alert>
      <Alert variant="destructive">
        <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} />
        <AlertTitle>Something went wrong</AlertTitle>
        <AlertDescription>
          Your changes could not be saved. Try again.
        </AlertDescription>
      </Alert>
    </div>
  );
}

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Demo</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export function ButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button variant="link">Link</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="xs">Extra small</Button>
        <Button size="sm">Small</Button>
        <Button>Default</Button>
        <Button size="lg">Large</Button>
        <Button size="icon" variant="outline" aria-label="Add">
          <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
        </Button>
        <Button>
          Continue
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            data-icon="inline-end"
          />
        </Button>
      </div>
    </div>
  );
}

export function CardDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>For growing product teams.</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">
            Details
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm">
          Unlimited projects, shared libraries and priority support.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button>Upgrade</Button>
        <Button variant="outline">Compare</Button>
      </CardFooter>
    </Card>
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

const chartConfig = {
  desktop: { label: "Desktop", color: "var(--chart-4)" },
  mobile: { label: "Mobile", color: "var(--chart-2)" },
} satisfies ChartConfig;

export function ChartDemo() {
  return (
    <figure>
      <figcaption className="mb-3 text-sm text-muted-foreground">
        Visitors per month by device (sample data)
      </figcaption>
      <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
        <BarChart accessibilityLayer data={visitors} barGap={2}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            tickFormatter={(month: string) => month.slice(0, 3)}
          />
          <YAxis width={32} tickLine={false} axisLine={false} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar
            dataKey="desktop"
            fill="var(--color-desktop)"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
          />
          <Bar
            dataKey="mobile"
            fill="var(--color-mobile)"
            radius={[4, 4, 0, 0]}
            maxBarSize={24}
          />
        </BarChart>
      </ChartContainer>
    </figure>
  );
}

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-updates" defaultChecked />
        <Label htmlFor="checkbox-updates">Email me product updates</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-terms" />
        <Label htmlFor="checkbox-terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-invalid" aria-invalid />
        <Label htmlFor="checkbox-invalid">Invalid</Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="checkbox-disabled" disabled />
        <Label htmlFor="checkbox-disabled">Disabled</Label>
      </div>
    </div>
  );
}

const code = `import { Button } from "@/components/ui/button"

export function Example() {
  return <Button variant="outline">Click me</Button>
}
`;

export function CodeBlockDemo() {
  const lines = useHighlightedCode(code, "tsx");

  return (
    <div className="flex flex-col gap-4">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>example.tsx</CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton value={code} />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent lineNumbers>
          {lines.map((line, index) => (
            <CodeBlockLine
              key={index}
              variant={index === 3 ? "highlighted" : "default"}
            >
              {line}
            </CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
      <CodeBlock size="sm">
        <CodeBlockContent>
          <CodeBlockLine variant="removed">
            {"<Button>Save</Button>"}
          </CodeBlockLine>
          <CodeBlockLine variant="added">
            {'<Button size="lg">Save</Button>'}
          </CodeBlockLine>
        </CodeBlockContent>
      </CodeBlock>
    </div>
  );
}

const frameworks = ["Next.js", "Remix", "Astro", "SvelteKit", "Nuxt"];

export function ComboboxDemo() {
  const anchor = useComboboxAnchor();

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="combobox-single">Framework</Label>
        <Combobox items={frameworks}>
          <ComboboxInput
            id="combobox-single"
            placeholder="Search frameworks"
            showClear
          />
          <ComboboxContent>
            <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="combobox-multiple">Multiple selection</Label>
        <Combobox
          items={frameworks}
          multiple
          defaultValue={["Next.js", "Astro"]}
        >
          <ComboboxChips ref={anchor}>
            <ComboboxValue>
              {(values: string[]) => (
                <>
                  {values.map((value) => (
                    <ComboboxChip key={value} aria-label={value}>
                      {value}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput
                    id="combobox-multiple"
                    placeholder={values.length ? "" : "Add frameworks"}
                  />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
          <ComboboxContent anchor={anchor}>
            <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem key={item} value={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </div>
    </div>
  );
}

export function DialogDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Edit profile</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update the name shown on your account.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2">
            <Label htmlFor="dialog-name">Name</Label>
            <Input id="dialog-name" defaultValue="Alex Doe" />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Save</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">Delete project</Button>
        </DialogTrigger>
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle>Delete this project?</DialogTitle>
            <DialogDescription>This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive">Delete</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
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
      <InputGroup>
        <InputGroupInput placeholder="Search" aria-label="Search" />
        <InputGroupAddon>
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton>Go</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="example.com" aria-label="Website" />
        <InputGroupAddon>
          <InputGroupText>https://</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Ask anything" aria-label="Message" />
        <InputGroupAddon align="block-end">
          <InputGroupText>Up to 500 characters</InputGroupText>
          <InputGroupButton variant="default" size="sm" className="ml-auto">
            Send
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export function InputOTPDemo() {
  return (
    <InputOTP maxLength={6} aria-label="One-time password">
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  );
}

export function LabelDemo() {
  return (
    <div className="flex max-w-sm flex-col gap-2">
      <Label htmlFor="label-email">
        <HugeiconsIcon icon={Mail01Icon} strokeWidth={2} className="size-4" />
        Email address
      </Label>
      <Input id="label-email" type="email" placeholder="you@example.com" />
    </div>
  );
}

export function ScrollAreaDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <ScrollArea className="h-48 rounded-xl border">
        <ul className="p-4 text-sm">
          {Array.from({ length: 20 }, (_, index) => (
            <li key={index} className="border-b py-2 last:border-b-0">
              Release 1.{20 - index}.0
            </li>
          ))}
        </ul>
      </ScrollArea>
      <ScrollArea className="min-w-0 self-start rounded-xl border whitespace-nowrap">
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
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}

export function SelectDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select>
        <SelectTrigger className="w-48" aria-label="Food">
          <SelectValue placeholder="Select a food" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruits</SelectLabel>
            <SelectItem value="apple">Apple</SelectItem>
            <SelectItem value="banana">Banana</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Vegetables</SelectLabel>
            <SelectItem value="carrot">Carrot</SelectItem>
            <SelectItem value="leek" disabled>
              Leek (sold out)
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select defaultValue="week">
        <SelectTrigger size="sm" aria-label="Period">
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper">
          <SelectGroup>
            <SelectItem value="day">Day</SelectItem>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select disabled>
        <SelectTrigger aria-label="Disabled select">
          <SelectValue placeholder="Disabled" />
        </SelectTrigger>
      </Select>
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
    <Table>
      <TableCaption>The same sample data as the chart.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Month</TableHead>
          <TableHead className="text-right">Desktop</TableHead>
          <TableHead className="text-right">Mobile</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {visitors.map((row) => (
          <TableRow key={row.month}>
            <TableCell className="font-medium">{row.month}</TableCell>
            <TableCell className="text-right tabular-nums">
              {row.desktop}
            </TableCell>
            <TableCell className="text-right tabular-nums">
              {row.mobile}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right tabular-nums">{desktop}</TableCell>
          <TableCell className="text-right tabular-nums">{mobile}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function TabsDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {(["default", "line"] as const).map((variant) => (
        <Tabs key={variant} defaultValue="account">
          <TabsList variant={variant}>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
            <TabsTrigger value="billing" disabled>
              Billing
            </TabsTrigger>
          </TabsList>
          <TabsContent value="account" className="py-2">
            Manage your account details.
          </TabsContent>
          <TabsContent value="password" className="py-2">
            Change your password.
          </TabsContent>
        </Tabs>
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
      <Toggle aria-label="Bold" defaultPressed>
        <HugeiconsIcon icon={TextBoldIcon} strokeWidth={2} />
      </Toggle>
      <Toggle variant="outline" aria-label="Italic">
        <HugeiconsIcon icon={TextItalicIcon} strokeWidth={2} />
      </Toggle>
      <Toggle variant="outline" size="lg">
        <HugeiconsIcon
          icon={TextUnderlineIcon}
          strokeWidth={2}
          data-icon="inline-start"
        />
        Underline
      </Toggle>
      <Toggle size="sm" disabled>
        Disabled
      </Toggle>
    </div>
  );
}

export function TooltipDemo() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap gap-3">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" className="capitalize">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on the {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
