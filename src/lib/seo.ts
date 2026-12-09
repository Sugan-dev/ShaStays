import type { Metadata } from "next";
import { isIsoDate, type BlogPost, publishedPosts } from "@/lib/blog";
import lodgingGraph from "@/lib/lodging-graph.json";
import { site } from "@/lib/site";

export const ogImage = {
  url: "/images/hero-banner.jpg",
  width: 1200,
  height: 675,
  alt: "The garden entrance and walkway of SHA Stays in Rameswaram",
  type: "image/jpeg",
};

export function pageMeta({
  title,
  description,
  path,
  absolute = false,
  image,
  article,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  image?: { url: string; alt: string; width?: number; height?: number };
  /** Set on a blog post so the share card is an article. Dates are omitted until they are real ISO dates. */
  article?: true | { publishedTime?: string; modifiedTime?: string };
}): Metadata {
  const canonical = path === "/" ? "/" : `${path.replace(/\/$/, "")}/`;
  const fullTitle = absolute ? title : `${title} | SHA Stays`;
  const shareImage = image
    ? { url: image.url, alt: image.alt, width: image.width ?? 1200, height: image.height ?? 800 }
    : ogImage;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical },
    openGraph: {
      title: fullTitle,
      description,
      url: canonical,
      siteName: site.name,
      locale: site.locale,
      images: [shareImage],
      ...(article
        ? {
            type: "article" as const,
            ...(typeof article === "object" &&
            article.publishedTime &&
            /^\d{4}-\d{2}-\d{2}/.test(article.publishedTime)
              ? {
                  publishedTime: article.publishedTime,
                  modifiedTime: article.modifiedTime ?? article.publishedTime,
                }
              : {}),
            authors: [site.name],
          }
        : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}

/**
 * WebSite + LodgingBusiness, copied from the approved graph.
 * Guest reviews stay off this graph: no Review and no AggregateRating.
 * The article route uses websiteGraph() so it does not output LodgingBusiness.
 */
export function siteGraph() {
  return lodgingGraph;
}

export function websiteGraph() {
  const website = lodgingGraph["@graph"].find((node) => node["@type"] === "WebSite");
  return {
    "@context": "https://schema.org" as const,
    "@graph": website ? [website] : [],
  };
}

/** Blog index. No Review or AggregateRating. Posts are the site's own writing. */
export function blogGraph() {
  const url = `${site.url}/blog/`;
  const items = publishedPosts();
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    name: "Notes from Rameswaram",
    description: "Notes from SHA Stays about staying in Rameswaram.",
    url,
    inLanguage: "en-IN",
    publisher: { "@id": `${site.url}/#lodging` },
    ...(items.length
      ? {
          blogPost: items.map((post) => ({
            "@type": "BlogPosting",
            headline: post.metaTitle ?? post.title,
            description: post.description,
            ...(isIsoDate(post.date) ? { datePublished: post.date } : {}),
            ...(isIsoDate(post.updated ?? post.date) ? { dateModified: post.updated ?? post.date } : {}),
            url: `${site.url}/blog/${post.slug}/`,
          })),
        }
      : {}),
  };
}

/** One blog post. Author is the stay, not a named person. No star rating. */
export function articleGraph(post: BlogPost) {
  const url = `${site.url}/blog/${post.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "en-IN",
    image: post.image ? `${site.url}${post.image.src}` : undefined,
    author: { "@type": "Organization", name: site.name, url: site.url },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/images/logo.png` },
    },
    isPartOf: { "@id": `${site.url}/blog/#blog` },
  };
}

export function breadcrumbGraph(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${site.url}${item.path === "/" ? "/" : `${item.path.replace(/\/$/, "")}/`}`,
    })),
  };
}
