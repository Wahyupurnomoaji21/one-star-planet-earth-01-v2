import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Earth, reviewed as software that never left beta: 4.5 billion years
// of development and it still ships with mosquitoes, hay fever, and a
// sun that burns you for stepping outside. One rating, three hostile
// features, nothing wasted.
const MAX_CHARS = 159;

const verdict = "One star.";
const premise = "4.5 billion years in beta";
const flaws = [
  "mosquitoes",
  "hay fever",
  "a sun that burns you for leaving the house",
];

function oxford(items: readonly string[]): string {
  if (items.length === 0) {
    return "";
  }
  if (items.length === 1) {
    return items[0];
  }
  const head = items.slice(0, -1).join(", ");
  return `${head}, and ${items[items.length - 1]}`;
}

function assembleReview(): string {
  return `${verdict} ${premise} and it still ships with ${oxford(flaws)}.`;
}

function problems(text: string): string[] {
  const found: string[] = [];
  if (text.length < 1 || text.length > MAX_CHARS) {
    found.push(`length ${text.length} is outside 1-${MAX_CHARS}`);
  }
  if (!text.startsWith(verdict)) {
    found.push("must open with the one-star verdict");
  }
  if (text.includes("\n") || text.includes("\r")) {
    found.push("must stay on a single line");
  }
  if (text.trim() !== text) {
    found.push("must not start or end with whitespace");
  }
  return found;
}

const review = assembleReview();
const issues = problems(review);
if (issues.length > 0) {
  throw new Error(`invalid review: ${issues.join("; ")}`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, review, "utf8");
console.log(`wrote entry.txt (${review.length} chars) to ${outFile}`);
