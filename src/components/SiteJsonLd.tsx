"use client";

import { usePathname } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { siteGraph, websiteGraph } from "@/lib/seo";

/** The 22 Theerthams article must not output LodgingBusiness. WebSite stays. */
const ARTICLE_PATH = "/blog/22-theerthams-of-rameswaram";

export function SiteJsonLd() {
  const pathname = usePathname() || "/";
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  return <JsonLd data={path === ARTICLE_PATH ? websiteGraph() : siteGraph()} />;
}
