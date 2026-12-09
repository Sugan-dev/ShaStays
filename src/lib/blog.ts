/**
 * Blog posts for /blog. Add a post to `posts`; the list, the detail page, the
 * sitemap and the BlogPosting JSON-LD all read this array.
 *
 * Write in the site's voice. Only state facts already confirmed in site.ts.
 * Do not invent a pool, restaurant, meals, beachfront, sea view, walking
 * distance to the temple, prices beyond the published "from" rates, or reviews.
 * A post image must be a photograph of what the caption says.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  /** URL segment, lowercase and hyphenated, e.g. "arriving-by-road". */
  slug: string;
  /** Visible H1 and blog-card title. */
  title: string;
  /** Absolute document title when it must not gain the site suffix. */
  metaTitle?: string;
  /** Search and social description. One or two sentences. */
  description: string;
  /** Answer line under the H1. Falls back to description. */
  lead?: string;
  /** Publish date, YYYY-MM-DD, or a go-live placeholder. */
  date: string;
  /** Set when the wording changes after publish. YYYY-MM-DD. */
  updated?: string;
  /** Shown instead of a word count when the body is a dedicated component. */
  minutes?: number;
  image?: { src: string; alt: string; credit?: string };
  blocks: BlogBlock[];
};

export const theerthamsSlug = "22-theerthams-of-rameswaram";

export const posts: BlogPost[] = [
  {
    slug: theerthamsSlug,
    title: "The 22 Theerthams of Rameswaram",
    metaTitle: "22 Theerthams of Rameswaram: List, Order and What to Carry",
    description:
      "A practical guide to the 22 theerthams inside Ramanathaswamy Temple, Rameswaram: list, order, timings and what to carry. Confirm hours before you go.",
    lead:
      "There are 22 holy theerthams inside Ramanathaswamy Temple, Rameswaram. The temple\u2019s official HR&CE site lists bathing from 5.30 am to 12.30 pm and 3.00 pm to 7.00 pm. Confirm hours before you go.",
    date: "2026-12-09",
    minutes: 8,
    image: {
      src: "/images/blog/ramanathaswamy-temple.webp",
      alt: "The painted corridor inside Ramanathaswamy Temple in Rameswaram",
      credit: "Photograph by AAK1969, CC0, via Wikimedia Commons.",
    },
    blocks: [],
  },
];

export function publishedPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function relatedPosts(slug: string, limit = 2) {
  return publishedPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}

export function isIsoDate(iso: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(iso);
}

/** "31 October 2026". Parsed as a calendar date so the server and client agree. */
export function formatBlogDate(iso: string) {
  if (!isIsoDate(iso)) return iso;
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function readingMinutes(post: BlogPost) {
  if (post.minutes) return post.minutes;
  const text = post.blocks
    .map((block) => (block.type === "ul" ? block.items.join(" ") : block.text))
    .join(" ");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
