/**
 * Fails when a visible FAQ module drifts from the FAQPage JSON-LD it feeds,
 * or from the approved schema files in seo-drafts/schema/.
 */
import { readFileSync } from "node:fs";
import { faqPageGraph, type FaqItem } from "../src/lib/faq.ts";
import { homeFaqs } from "../src/lib/faqs/home.ts";
import { locationFaqs } from "../src/lib/faqs/location.ts";
import { privateFaqs } from "../src/lib/faqs/private-resort.ts";
import { roomsFaqs } from "../src/lib/faqs/rooms.ts";
import { theerthamsFaqs } from "../src/lib/faqs/theerthams.ts";

const root = new URL("..", import.meta.url);

function readJson(relative: string) {
  return JSON.parse(readFileSync(new URL(relative, root), "utf8")) as {
    mainEntity?: { name: string; acceptedAnswer: { text: string } }[];
  };
}

function same(actual: unknown, expected: unknown, label: string) {
  const a = JSON.stringify(actual);
  const b = JSON.stringify(expected);
  if (a === b) return;
  console.error(`FAIL ${label}`);
  console.error("actual  ", a.slice(0, 500));
  console.error("expected", b.slice(0, 500));
  process.exitCode = 1;
}

const pages: { file: string; items: readonly FaqItem[]; schemaCount: number }[] = [
  { file: "seo-drafts/schema/faq-home.json", items: homeFaqs, schemaCount: 17 },
  { file: "seo-drafts/schema/faq-rooms.json", items: roomsFaqs, schemaCount: 8 },
  { file: "seo-drafts/schema/faq-location.json", items: locationFaqs, schemaCount: 7 },
  { file: "seo-drafts/schema/faq-private-resort.json", items: privateFaqs, schemaCount: 10 },
  { file: "seo-drafts/schema/faq-article-22-theerthams.json", items: theerthamsFaqs, schemaCount: 9 },
];

for (const page of pages) {
  const graph = faqPageGraph(page.items);
  const draft = readJson(page.file);
  if (graph.mainEntity.length !== page.schemaCount) {
    console.error(`FAIL ${page.file}: expected ${page.schemaCount} schema FAQs, got ${graph.mainEntity.length}`);
    process.exitCode = 1;
  }
  for (const item of page.items) {
    if (item.schema === false && graph.mainEntity.some((entry) => entry.name === item.question)) {
      console.error(`FAIL ${page.file}: schema:false question leaked into JSON-LD: ${item.question}`);
      process.exitCode = 1;
    }
  }
  same(
    graph.mainEntity.map((entry) => ({ question: entry.name, answer: entry.acceptedAnswer.text })),
    (draft.mainEntity ?? []).map((entry) => ({ question: entry.name, answer: entry.acceptedAnswer.text })),
    page.file,
  );
  JSON.parse(JSON.stringify(graph));
}

const hidden = locationFaqs.filter((item) => item.schema === false).map((item) => item.question);
if (hidden.length !== 3) {
  console.error(`FAIL location schema:false count: ${hidden.length}`);
  process.exitCode = 1;
}

same(readJson("src/lib/lodging-graph.json"), readJson("seo-drafts/schema/sitewide-lodging-graph.json"), "lodging graph");
same(
  readJson("src/lib/article-22-theerthams.json"),
  readJson("seo-drafts/schema/article-22-theerthams.json"),
  "article schema",
);

if (process.exitCode) {
  console.error("FAQ schema check failed.");
} else {
  console.log("FAQ schema check passed.");
}
