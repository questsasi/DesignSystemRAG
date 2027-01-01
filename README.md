# DesignSystem RAG

A React design system, and the groundwork for a retrieval-augmented (RAG) assistant that answers questions about it: which variants exist, how to use a component, where to change a token.

## Status

| Part | State |
| --- | --- |
| Component library (22 components) | Working |
| Demo page with samples of every component | Working |
| Chat interface | Interface only: messages are shown but not sent anywhere |
| Evaluation questions | Written, with no runner yet |
| Retrieval and answer generation | Not started |

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/questsasi/DesignSystemRAG.git
cd DesignSystemRAG
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed.

| Route | What's there |
| --- | --- |
| `/demo` | Samples of every component |
| `/playground` | The chat assistant, opened from the button in the bottom-right corner |

Press `d` on any page to toggle dark mode.

## Using the components

Each file in `components/ui` exports one component, configured entirely through props. There are no sub-components to assemble and no JSX children.

```tsx
import { Accordion } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"

export function Example() {
  return (
    <>
      <Button variant="outline" label="Save" />
      <Button href="/demo" label="Components" />

      <Accordion
        type="single"
        collapsible
        items={[
          {
            value: "theme",
            title: "Can I change the theme?",
            content: "Yes. Edit the CSS variables in globals.css.",
          },
        ]}
      />
    </>
  )
}
```

Available components: Accordion, Alert, Breadcrumb, Button, Card, Chart, Checkbox, CodeBlock, Combobox, Dialog, Input, InputGroup, InputOTP, Label, ScrollArea, Select, Separator, Table, Tabs, Textarea, Toggle, Tooltip.

See [`app/demo/demos.tsx`](app/demo/demos.tsx) for a working example of each.

### Adding a component

1. Create it in `components/ui`. If you generate it with `npx shadcn add`, convert it to the single-export, props-only form above.
2. Add a demo to `app/demo/demos.tsx` and list it in `app/demo/page.tsx`.

### Theming

Colors and other design tokens are CSS variables in [`app/globals.css`](app/globals.css), with dark mode overrides in the `.dark` block.

## Evaluation questions

[`evals/questions.json`](evals/questions.json) holds 20 questions for testing the assistant, each with an expected answer. Fifteen can be answered from the code and list the source files that support the answer. The other five can't, and check that the assistant says so instead of inventing something.

## Project structure

```
app/             Pages, layout and global styles
  demo/          Component samples
  playground/    Chat interface
components/      Site header, footer and theme provider
  ui/            Design system components
evals/           Evaluation questions
hooks/, lib/     Code highlighting and shared utilities
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Check types |
| `npm run format` | Format TypeScript files with Prettier |

## Built with

Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, Radix UI, Base UI, Recharts, Shiki and Hugeicons.

## License

[MIT](LICENSE) © Sasikumar
