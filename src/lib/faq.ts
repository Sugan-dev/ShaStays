export type FaqItem = {
  question: string;
  answer: string;
  /** When false, the question is shown on the page and left out of FAQPage JSON-LD. */
  schema?: boolean;
};

/** FAQPage JSON-LD built from the same strings the page renders. */
export function faqPageGraph(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage" as const,
    mainEntity: items
      .filter((item) => item.schema !== false)
      .map((item) => ({
        "@type": "Question" as const,
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer" as const,
          text: item.answer,
        },
      })),
  };
}
