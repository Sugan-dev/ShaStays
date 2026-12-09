import type { IconName } from "@/components/Icon";
import { parkingLine, photos, places, type Place } from "@/lib/site";

/**
 * Private Stay page content (book the entire property for one group).
 * Say "entire property" or "private stay", not "resort".
 * Pricing is quoted on enquiry and is not shown on the page.
 * Add a `src` to empty gallery slots when group photographs are ready.
 */

export const privateHero = {
  alt: "The garden entrance and walkway of SHA Stays in Rameswaram",
  width: 1600,
  height: 900,
  src: "/images/hero-1600.webp",
  srcSet: "/images/hero-800.webp 800w, /images/hero-1600.webp 1600w",
  avifSrcSet: "/images/hero-800.avif 800w, /images/hero-1600.avif 1600w",
  preload: "/images/hero-800.avif",
};

export const privateStoryImage = {
  src: "/images/gallery/outdoor-arch.webp",
  alt: "The garden path at SHA Stays, shaded by trees between the rooms",
};

export const privateBenefits = [
  "All 6 rooms",
  "Entire property exclusively for your group",
  "No unrelated guests",
  "One place for everyone",
  "Convenient group parking",
  "A comfortable base for exploring Rameswaram",
] as const;

export const privateAudiences = [
  {
    title: "Family Trips",
    text: "Extended families travelling together.",
  },
  {
    title: "Temple & Pilgrimage Groups",
    text: "Groups visiting Ramanathaswamy Temple and the spiritual destinations of Rameswaram.",
  },
  {
    title: "Friends Trips",
    text: "One place to stay, relax and spend time together.",
  },
  {
    title: "Corporate & Team Trips",
    text: "Small teams looking for a private stay.",
  },
  {
    title: "Wedding & Family Events",
    text: "A convenient base for families attending events in Rameswaram.",
  },
  {
    title: "Groups Travelling Together",
    text: "Small private groups travelling together. (SHA Stays does not sell tour packages.)",
  },
] as const;

export const privateInclusions: { title: string; text: string; icon: IconName }[] = [
  {
    title: "6 Private Rooms",
    text: "Groups of 15 to 21 guests across all six rooms — two SHA King Rooms and four SHA Queen Rooms. Extra beds are subject to availability.",
    icon: "bed",
  },
  {
    title: "Entire Property",
    text: "The property is reserved exclusively for your group.",
    icon: "home",
  },
  {
    title: "Group Parking",
    text: `${parkingLine} There is CCTV on site.`,
    icon: "car",
  },
  {
    title: "Complete Privacy",
    text: "No unrelated guests during your private stay.",
    icon: "lock",
  },
  {
    title: "Rameswaram Location",
    text: "On NH 87, under 500 m from the Abdul Kalam Memorial and about 5 km by road from Ramanathaswamy Temple.",
    icon: "pin",
  },
];

export const privateSteps = [
  {
    number: "01",
    title: "Tell Us About Your Group",
    text: "Tell us your group size, travel date and vehicle type.",
  },
  {
    number: "02",
    title: "Get Your Private Stay Quote",
    text: "We'll quote for the whole property based on your group and dates.",
  },
  {
    number: "03",
    title: "Confirm Your Booking",
    text: "Confirm with the 30% advance. Full refund if cancelled 7 or more days before check-in.",
  },
  {
    number: "04",
    title: "Arrive & Enjoy",
    text: "Come to Rameswaram, park your vehicle and enjoy the property exclusively with your group.",
  },
] as const;

export const privateStats = [
  { value: "6", label: "Rooms" },
  { value: "15–21", label: "Guests (15 to 21)" },
  { value: "1", label: "Group" },
  { value: "0", label: "Unrelated Guests" },
] as const;

export const privatePackage = {
  name: "Private Stay",
  summary: "The entire SHA Stays, reserved for one group.",
  price: "Price on enquiry",
  priceNote:
    "Every group is different, so we quote for your dates, group size and the arrangement you need.",
  features: [
    "Entire property",
    "All 6 rooms",
    "No unrelated guests",
    parkingLine,
    "CCTV on site",
    "Extra beds, subject to availability",
  ],
  cta: "Enquire for a Quote",
} as const;

function place(slug: string): Place {
  const found = places.find((item) => item.slug === slug);
  if (!found) throw new Error(`Missing place: ${slug}`);
  return found;
}

export const privatePlaces: Place[] = [
  place("ramanathaswamy-temple"),
  place("abdul-kalam-memorial"),
  place("dhanushkodi"),
  place("pamban-bridge"),
  place("ariyaman-beach"),
  {
    slug: "rameshwaram-beach",
    name: "Rameswaram Beach",
    description: "Time along the shore, an easy outing from your group's private base.",
  },
];

export type PrivateGallerySlot = {
  id: string;
  caption: string;
  alt: string;
  src?: string;
  tall?: boolean;
};

export const privateGallery: PrivateGallerySlot[] = [
  {
    id: "entrance",
    caption: "Front gate",
    src: "/images/gallery/outdoor-gate.webp",
    alt: "The front gate of SHA Stays, with the garden walkway and trees beyond",
  },
  {
    id: "van-arrival",
    caption: "Group arriving by van",
    alt: "A group arriving at SHA Stays by van",
  },
  {
    id: "group-entrance",
    caption: "Group at the entrance",
    alt: "A travelling group at the entrance of SHA Stays",
  },
  {
    id: "rooms",
    caption: "Rooms",
    src: "/images/rooms/king-room.webp",
    alt: "SHA King Room with a king-size bed, air conditioning and a decorative door",
  },
  {
    id: "parking",
    caption: "Parking",
    alt: "Parking at SHA Stays for a group's cars or travelling vehicle",
  },
  {
    id: "night",
    caption: "Night exterior",
    src: "/images/gallery/outdoor-night.webp",
    alt: "The SHA Stays entrance at night, with lights along the garden walkway",
    tall: true,
  },
  {
    id: "relaxing",
    caption: "Group relaxing",
    alt: "A group relaxing together at SHA Stays",
  },
  {
    id: "sightseeing",
    caption: "Dhanushkodi",
    src: photos.dhanushkodi.src,
    alt: photos.dhanushkodi.alt,
  },
  {
    id: "temple",
    caption: "Ramanathaswamy Temple",
    src: photos.gopuram.src,
    alt: photos.gopuram.alt,
    tall: true,
  },
];

export const privateFit = [
  "A family travelling together",
  "A group arriving by car or van",
  "A pilgrimage group",
  "Friends travelling together",
  "A small corporate team",
  "A wedding/event group",
  "A group travelling together and looking for private accommodation",
] as const;

export const privateNotFit = [
  "You're travelling alone",
  "You need only one room",
  "You prefer a large hotel with many facilities",
] as const;

export const vehicleTypes = ["Van", "Car", "Multiple cars", "Other"] as const;
