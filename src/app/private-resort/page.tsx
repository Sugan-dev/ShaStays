import { preload } from "react-dom";
import { PrivateResortPage } from "@/components/PrivateResortPage";
import { privateHero } from "@/lib/private-resort";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Private Group Stay in Rameswaram: All 6 Rooms",
  description:
    "Book all 6 rooms at SHA Stays in Rameswaram for your group of 15 to 21 guests. Free, secured parking for 4 cars; a mini van fits. Enquire.",
  path: "/private-resort",
});

export default function Page() {
  preload(privateHero.preload, {
    as: "image",
    type: "image/avif",
    fetchPriority: "high",
  });

  return <PrivateResortPage />;
}
