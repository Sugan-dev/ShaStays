import type { FaqItem } from "@/lib/faq";
import { homeFaqs } from "@/lib/faqs/home";

function homeAnswer(question: string) {
  const item = homeFaqs.find((faq) => faq.question === question);
  if (!item) throw new Error(`Missing home FAQ: ${question}`);
  return item.answer;
}

/** Same answers as the home FAQ, in the shorter order for /rooms/. */
export const roomsFaqs: FaqItem[] = [
  "How many people can each room sleep?",
  "Do you have parking?",
  "How do I check availability and book?",
  "How much does a room cost?",
  "How far is SHA Stays from Ramanathaswamy Temple?",
  "What are the check-in and check-out times?",
  "Can we get an extra mattress?",
  "Are children welcome, and are pets allowed?",
].map((question) => ({ question, answer: homeAnswer(question) }));
