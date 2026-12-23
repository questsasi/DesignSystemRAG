import type { Metadata } from "next";

import * as demos from "./demos";

export const metadata: Metadata = {
  title: "Component demo",
  description: "Samples of every installed UI component.",
};

const sections = [
  { id: "accordion", title: "Accordion", Demo: demos.AccordionDemo },
  { id: "alert", title: "Alert", Demo: demos.AlertDemo },
  { id: "breadcrumb", title: "Breadcrumb", Demo: demos.BreadcrumbDemo },
  { id: "button", title: "Button", Demo: demos.ButtonDemo },
  { id: "card", title: "Card", Demo: demos.CardDemo },
  { id: "chart", title: "Chart", Demo: demos.ChartDemo },
  { id: "checkbox", title: "Checkbox", Demo: demos.CheckboxDemo },
  { id: "code-block", title: "Code Block", Demo: demos.CodeBlockDemo },
  { id: "combobox", title: "Combobox", Demo: demos.ComboboxDemo },
  { id: "dialog", title: "Dialog", Demo: demos.DialogDemo },
  { id: "input", title: "Input", Demo: demos.InputDemo },
  { id: "input-group", title: "Input Group", Demo: demos.InputGroupDemo },
  { id: "input-otp", title: "Input OTP", Demo: demos.InputOTPDemo },
  { id: "label", title: "Label", Demo: demos.LabelDemo },
  { id: "scroll-area", title: "Scroll Area", Demo: demos.ScrollAreaDemo },
  { id: "select", title: "Select", Demo: demos.SelectDemo },
  { id: "separator", title: "Separator", Demo: demos.SeparatorDemo },
  { id: "table", title: "Table", Demo: demos.TableDemo },
  { id: "tabs", title: "Tabs", Demo: demos.TabsDemo },
  { id: "textarea", title: "Textarea", Demo: demos.TextareaDemo },
  { id: "toggle", title: "Toggle", Demo: demos.ToggleDemo },
  { id: "tooltip", title: "Tooltip", Demo: demos.TooltipDemo },
];

export default function DemoPage() {
  return (
    <div className="mx-auto flex max-w-5xl gap-10 px-6 py-10">
      <nav
        aria-label="Components"
        className="sticky top-24 hidden max-h-[calc(100svh-8.5rem)] w-40 shrink-0 self-start overflow-y-auto md:block"
      >
        <ul className="flex flex-col gap-1 text-sm">
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main className="flex min-w-0 flex-1 flex-col gap-12">
        <header>
          <h1 className="font-heading text-3xl font-semibold">Components</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Samples of all {sections.length} installed components. Press{" "}
            <kbd className="font-mono">d</kbd> to toggle dark mode.
          </p>
        </header>

        {sections.map(({ id, title, Demo }) => (
          <section
            key={id}
            id={id}
            aria-labelledby={`${id}-title`}
            className="scroll-mt-24"
          >
            <h2
              id={`${id}-title`}
              className="mb-4 font-heading text-lg font-medium"
            >
              {title}
            </h2>
            <Demo />
          </section>
        ))}
      </main>
    </div>
  );
}
