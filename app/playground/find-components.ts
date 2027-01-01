import { sections } from "@/app/demo/sections"

export type Section = (typeof sections)[number]

// "tabs" is stored as "tab", so that both forms match.
const byName = new Map(
  sections.map((section) => [
    section.id.replaceAll("-", "").replace(/s$/, ""),
    section,
  ])
)

// Longest first, so "input group" isn't read as "input".
const names = sections
  .map(({ id }) => id.replace(/s$/, "").replaceAll("-", "[\\s-]?"))
  .sort((a, b) => b.length - a.length)

const pattern = new RegExp(`\\b(${names.join("|")})(?:es|s)?\\b`, "gi")

/** The components named in a question, in the order they are mentioned. */
export function findComponents(question: string): Section[] {
  const found = new Set<Section>()
  for (const [, name] of question.matchAll(pattern)) {
    const section = byName.get(name.toLowerCase().replace(/[\s-]/g, ""))
    if (section) found.add(section)
  }
  return [...found]
}
