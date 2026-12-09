import type { IconName } from "@/components/Icon";

/**
 * SHA Stays content: the single source of truth for copy and facts.
 *
 * Add property photographs only when they are photos of SHA Stays.
 * Leave a field blank rather than guessing; empty fields are hidden.
 */

export const site = {
  name: "SHA Stays",
  descriptor: "A Peaceful Stay in Rameswaram",
  tagline: "Stay Beyond Ordinary.",
  supporting:
    "SHA Stays is a six-room, garden-view stay on NH 87, Rameswaram, with AC family rooms and free, secured on-site parking for 4 cars. Book direct; we confirm availability and the rate when you enquire.",
  url: "https://shastays.com",
  locale: "en_IN",
  title: "SHA Stays Rameswaram | Family Rooms with Parking",
  description:
    "Family rooms at SHA Stays on NH 87, Rameswaram. Under 500 m from the Abdul Kalam Memorial; about 5 km by road from Ramanathaswamy Temple. Enquire to book.",
  /**
   * Publish the confirmed "from" room rates. Set this to false in peak periods,
   * when the rate charged is higher than priceFrom: the site then says
   * "Price on enquiry" and does not show a rupee amount. Also update public/llms.txt.
   */
  showRoomPrices: false,
};

/**
 * Postal address exactly as on the Google Business Profile (postal spelling "Rameswaram").
 * Name, address and phone must read the same everywhere for Google to match the site to the profile.
 * Also feeds the JSON-LD.
 */
/** One line, exactly as published. Schema splits the same address into PostalAddress fields. */
export const publicAddress =
  "2 1750 5, Santhiya Nagar, Rameswaram, Near by Dr A P J Abdual Kalam Memorial, 623529";

export const parkingLine =
  "Free, secured on-site parking for 4 cars; a mini van fits.";

export const lateArrival =
  "Share your arrival time on WhatsApp when you book and we'll plan your check-in.";

const address = {
  street: "2 1750 5, Santhiya Nagar, Rameswaram, Near by Dr A P J Abdual Kalam Memorial",
  locality: "Rameswaram",
  region: "Tamil Nadu",
  postalCode: "623529",
  country: "India",
};

/** The Google Business Profile pin. */
const geo = { latitude: 9.2866697, longitude: 79.2739736 };

const googleMapsUrl = "https://maps.google.com/?cid=16047745359765379535";

export const contact = {
  phone: "+919345851313",
  phoneDisplay: "+91 93458 51313",
  phoneAlt: "+917418143765",
  phoneAltDisplay: "+91 74181 43765",
  /** Digits with country code, no plus or spaces. */
  whatsapp: "919345851313",
  whatsappDisplay: "+91 93458 51313",
  email: "shastaysrmm@gmail.com",
  address,
  addressLines: [publicAddress],
  geo,
  /** The Google Business Profile listing. */
  googleMapsUrl,
  mapEmbedUrl: "https://www.google.com/maps?cid=16047745359765379535&output=embed",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${geo.latitude}%2C${geo.longitude}`,
  mapNote: "The pin marks SHA Stays, near the Dr. A.P.J. Abdul Kalam Memorial.",
  /** Full profile URL, e.g. https://www.instagram.com/<handle>/. Hidden while empty. */
  instagram: "https://www.instagram.com/sha.stays/",
  facebook: "https://www.facebook.com/profile.php?id=61594842353888",
  /** Third-party listings of this property; used as `sameAs` in the JSON-LD only. */
  listings: [
    "https://www.agoda.com/sha-stays/hotel/rameswaram-in.html",
    "https://www.booking.com/hotel/in/sha-stays.html",
  ],
};

export const propertyPhotos = {
  exterior: "/images/hero-1600.webp",
  king: "/images/rooms/king-room.webp",
  queen: "/images/rooms/queen-room.webp",
  entrance: "",
  greenery: "",
};

export type PhotoCredit = {
  title: string;
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
};

export type Photo = {
  src: string;
  alt: string;
  fit?: string;
  credit: PhotoCredit;
};

const ccBySa4 = {
  license: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const photos = {
  kalam: {
    src: "/images/kalam.webp",
    alt: "Dr. A.P.J. Abdul Kalam Memorial in Rameswaram, a sandstone building with a dome and palm trees",
    fit: "object-[center_40%]",
    credit: {
      title: "Abdul Kalam Memorial",
      author: "Selvakumar mallar",
      license: "CC0",
      licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:APJ_Abdul_Kalam_Memorial_Rameswaram.jpg",
    },
  },
  corridor: {
    src: "/images/temple-corridor.webp",
    alt: "The long painted corridor of Ramanathaswamy Temple in Rameswaram",
    fit: "object-center",
    credit: {
      title: "Ramanathaswamy Temple corridor",
      author: "Vensatry",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Ramanathaswamy_temple_corridor.JPG",
    },
  },
  gopuram: {
    src: "/images/temple-gopuram.webp",
    alt: "The gopuram of Ramanathaswamy Temple rising above the street in Rameswaram",
    fit: "object-top",
    credit: {
      title: "Ramanathaswamy Temple",
      author: "Kondephy",
      ...ccBySa4,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Shree_Rameshwaram_Jyotirlinga_Shivam_Temple.jpg",
    },
  },
  pamban: {
    src: "/images/pamban.webp",
    alt: "The Pamban rail bridge opening over the sea between the mainland and Rameswaram Island",
    fit: "object-[center_70%]",
    credit: {
      title: "Pamban Bridge",
      author: "N. Vivekananthamoorthy",
      ...ccBySa4,
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Pamban_Bridge_connecting_Mandapam_and_Rameswaram_Island.jpg",
    },
  },
  dhanushkodi: {
    src: "/images/dhanushkodi.webp",
    alt: "The sea and a narrow spit of land at Dhanushkodi, on the eastern edge of Rameswaram Island",
    fit: "object-center",
    credit: {
      title: "Dhanushkodi",
      author: "Shajinss",
      ...ccBySa4,
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Dhanushkodisea.jpg",
    },
  },
} satisfies Record<string, Photo>;

export const hero = propertyPhotos.exterior
  ? {
      src: propertyPhotos.exterior,
      alt: "The garden entrance and walkway of SHA Stays in Rameswaram",
      fit: "object-center",
      caption: "",
    }
  : {
      src: photos.kalam.src,
      alt: photos.kalam.alt,
      fit: photos.kalam.fit,
      caption: "Pictured: the Abdul Kalam Memorial, near SHA Stays.",
    };

export const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/private-resort", label: "Private Stay" },
  { href: "/experience", label: "Rameswaram" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  { href: "/rooms", label: "Rooms" },
  { href: "/private-resort", label: "Private Stay" },
  { href: "/experience", label: "Rameswaram" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/location", label: "Location" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const trustBar: { label: string; icon: IconName }[] = [
  { label: "6 Garden-View Rooms", icon: "bed" },
  { label: "Under 500 m from Abdul Kalam Memorial", icon: "landmark" },
  { label: "About 5 km by road from Ramanathaswamy Temple", icon: "temple" },
  { label: "On NH 87", icon: "road" },
  { label: "Free, Secured Parking", icon: "car" },
];

export const reasons: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Convenient Location",
    text: "On NH 87, under 500 m from the Abdul Kalam Memorial and about 5 km by road from Ramanathaswamy Temple.",
    icon: "pin",
  },
  {
    title: "Six Garden-View Rooms",
    text: "Just six rooms, so the stay feels personal rather than crowded.",
    icon: "leaf",
  },
  {
    title: "Easy Road Access",
    text: "On NH 87, convenient for travellers arriving by car or van.",
    icon: "road",
  },
  {
    title: "Comfortable Rooms",
    text: "Clean, air-conditioned rooms with a private bathroom, a TV and Wi-Fi (shared property-wide), thoughtfully prepared for a restful night.",
    icon: "bed",
  },
  {
    title: "Free, Secured Parking",
    text: `${parkingLine} There is CCTV on site.`,
    icon: "car",
  },
  {
    title: "Group Friendly",
    text: "A practical choice for families and groups, or book all six rooms for yourselves (groups of 15 to 21 guests).",
    icon: "users",
  },
];

export type RoomPhoto = {
  src: string;
  alt: string;
  tall?: boolean;
};

export type Amenity = { label: string; icon: IconName };

export type Room = {
  slug: string;
  name: string;
  number: string;
  bed: string;
  countLabel: string;
  /** "Two rooms (Rooms 1–2)" for cards and the plan table. */
  countDetail: string;
  /** Card and hero line, for example "Sleeps 3 in the bed…". */
  sleeps: string;
  /** Longer card line used on /rooms/. */
  sleepsDetail: string;
  /** Comparison and plan-table value, without a "Sleeps" prefix. */
  sleepsPlan: string;
  /** Paragraph under the amenity list on the room page. */
  occupancyNote: string;
  /** Maximum guests, including one extra bed. */
  maxGuests: number;
  /** Starting rate per night in rupees, as confirmed by the owner. */
  priceFrom: number;
  description: string;
  amenities: Amenity[];
  image: string;
  photos: RoomPhoto[];
};

export const sharedAmenities: Amenity[] = [
  { label: "Air conditioning", icon: "ac" },
  { label: "Private bathroom", icon: "bath" },
  { label: "Wi-Fi (shared property-wide)", icon: "wifi" },
  { label: "Television", icon: "tv" },
];

/** Order used by the "In every room" list on /rooms/. */
export const inEveryRoom: Amenity[] = [
  { label: "Air conditioning", icon: "ac" },
  { label: "Television", icon: "tv" },
  { label: "Wi-Fi (shared property-wide)", icon: "wifi" },
  { label: "Private bathroom", icon: "bath" },
];

/** Property-wide, not in-room: never list CCTV as a room amenity. */
export const propertyAmenities: Amenity[] = [
  { label: parkingLine, icon: "car" },
  { label: "CCTV on site", icon: "cctv" },
];

export const mattressNote = "An extra mattress is available on request, subject to availability.";

export const whereYouStay = `SHA Stays is on NH 87, under 500 m from the Dr. A.P.J. Abdul Kalam Memorial and about 5 km by road from Ramanathaswamy Temple. ${parkingLine}`;

/** House policies confirmed by the owner. Shown on /rooms. */
export const policies = [
  { label: "Check-in", value: "12 pm" },
  { label: "Check-out", value: "11 am" },
  { label: "Booking advance", value: "30% advance" },
  { label: "Cancellation", value: "Full refund if cancelled 7 or more days before check-in" },
  { label: "Extra mattress", value: "On request, subject to availability" },
  { label: "Children", value: "Welcome" },
  { label: "Pets", value: "Not allowed" },
  { label: "Smoking", value: "Allowed only in the garden area" },
] as const;

export const roomSize = { label: "111 to 116 sq ft", min: 111, max: 116 };

/** Upper end of a private-stay group. Copy says "15 to 21", not "up to 21". */
export const maxGroupSize = 21;

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** Visible room rate. "Price on enquiry" while showRoomPrices is off. */
export function roomPriceLabel(priceFrom: number) {
  return site.showRoomPrices ? `From ${formatRupees(priceFrom)} / night` : "Price on enquiry";
}

export function roomFacts(room: Room) {
  return [
    { label: "Price", value: roomPriceLabel(room.priceFrom) },
    { label: "Sleeps", value: room.sleepsPlan },
    { label: "Room size", value: roomSize.label },
    { label: "Bed", value: room.bed },
  ];
}

export const rooms: Room[] = [
  {
    slug: "sha-king-room",
    name: "SHA King Room",
    number: "01",
    bed: "King-size bed",
    countLabel: "Two rooms",
    countDetail: "Two rooms (Rooms 1–2)",
    sleeps: "Base 3, max 4",
    sleepsDetail: "Base 3, max 4",
    sleepsPlan: "Base 3, max 4",
    occupancyNote:
      "Base 3, max 4: 3 in the bed, up to 4 with an extra bed. The extra bed is subject to availability. Tell us your group size when you enquire.",
    maxGuests: 4,
    priceFrom: 2500,
    description: "A comfortable air-conditioned room with a king-size bed, for couples and families.",
    amenities: [{ label: "King-size bed", icon: "bed" }, ...sharedAmenities],
    image: propertyPhotos.king,
    photos: [
      {
        src: "/images/rooms/king-room.webp",
        alt: "SHA King Room with a king-size bed, air conditioning and a decorative door",
      },
      {
        src: "/images/rooms/king-bed.webp",
        alt: "King-size bed with white pillows in the SHA King Room",
        tall: true,
      },
      {
        src: "/images/rooms/king-tv.webp",
        alt: "Television and dressing table beside the bed in the SHA King Room",
        tall: true,
      },
      {
        src: "/images/rooms/king-bathroom.webp",
        alt: "Washbasin and mirror in the SHA King Room bathroom",
        tall: true,
      },
      {
        src: "/images/rooms/king-entrance.webp",
        alt: "Entrance of a SHA King Room, with a white door and a palm beside the veranda",
        tall: true,
      },
    ],
  },
  {
    slug: "sha-queen-room",
    name: "SHA Queen Room",
    number: "02",
    bed: "Queen-size bed",
    countLabel: "Four rooms",
    countDetail: "Four rooms (Rooms 3–6)",
    sleeps: "Base 2, max 3",
    sleepsDetail: "Base 2, max 3",
    sleepsPlan: "Base 2, max 3",
    occupancyNote:
      "Base 2, max 3: 2 in the bed, up to 3 with an extra bed. The extra bed is subject to availability. Tell us your group size when you enquire.",
    maxGuests: 3,
    priceFrom: 1800,
    description: "A welcoming air-conditioned room with a queen-size bed, for families and friends.",
    amenities: [{ label: "Queen-size bed", icon: "bed" }, ...sharedAmenities],
    image: propertyPhotos.queen,
    photos: [
      {
        src: "/images/rooms/queen-room.webp",
        alt: "SHA Queen Room with a queen-size bed, a chair and a wall-mounted television",
      },
      {
        src: "/images/rooms/queen-bed.webp",
        alt: "Queen-size bed with white pillows and a blue patterned curtain",
      },
      {
        src: "/images/rooms/queen-room-2.webp",
        alt: "Another SHA Queen Room, with a queen-size bed, a bench and framed pictures",
      },
      {
        src: "/images/rooms/queen-bathroom.webp",
        alt: "Private bathroom in a SHA Queen Room, with a shower and toilet",
        tall: true,
      },
      {
        src: "/images/rooms/queen-washbasin.webp",
        alt: "Washbasin and shell-framed mirror in a SHA Queen Room bathroom",
        tall: true,
      },
      {
        src: "/images/rooms/queen-entrance.webp",
        alt: "Two SHA Queen Room entrances, each with a short flight of steps and a small veranda",
      },
    ],
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export type Place = {
  slug: string;
  name: string;
  description: string;
  /** One line for photo cards. */
  short?: string;
  /** Only verified distances. */
  distance?: string;
  /** Longer guide text for the Rameswaram page. Well-documented facts only. */
  details?: string;
  photo?: Photo;
};

export const places: Place[] = [
  {
    slug: "ramanathaswamy-temple",
    name: "Ramanathaswamy Temple",
    description:
      "One of India's most revered pilgrimage destinations and the spiritual heart of Rameswaram.",
    short: "The spiritual heart of Rameswaram.",
    distance: "About 5 km away by road",
    details:
      "One of the twelve Jyotirlingas and a Char Dham pilgrimage site, the temple is known for its long pillared corridors. Many pilgrims bathe in the sea at Agni Theertham and then in the sacred wells inside the temple before darshan. The temple is about 5 km from SHA Stays by road, so plan to drive rather than walk, and check timings and dress customs before you go.",
    photo: photos.gopuram,
  },
  {
    slug: "abdul-kalam-memorial",
    name: "Abdul Kalam Memorial",
    description:
      "Discover the life and legacy of Dr. A.P.J. Abdul Kalam, India's beloved former President and scientist.",
    short: "A meaningful stop, under 500 m from SHA Stays.",
    distance: "Under 500 m away",
    details:
      "The memorial at Pei Karumbu was designed and built by DRDO and inaugurated by Prime Minister Narendra Modi on 27 July 2017. It honours Dr Kalam, who was born in Rameswaram. It is under 500 m from SHA Stays, a short walk, so it is an easy visit on the day you arrive or the morning you leave. Check visiting hours locally before you go.",
    photo: photos.kalam,
  },
  {
    slug: "pamban-bridge",
    name: "Pamban Bridge",
    description:
      "Witness one of India's most iconic railway and engineering landmarks connecting the mainland with Rameswaram Island.",
    short: "An iconic bridge over the sea to the island.",
    details:
      "The Pamban bridges join the island to the mainland at Mandapam. The original rail bridge, opened in 1914, was India's first sea bridge; a new vertical-lift rail bridge now stands beside it, alongside the road bridge you drive across to reach Rameswaram.",
    photo: photos.pamban,
  },
  {
    slug: "dhanushkodi",
    name: "Dhanushkodi",
    description:
      "Explore the atmospheric landscape at the eastern edge of the island, where history, sea and mythology meet.",
    short: "Dramatic landscapes at the island's edge.",
    details:
      "Dhanushkodi was a busy town until the 1964 cyclone left it in ruins. Today people come for the remains of the old church and railway station, the open shoreline and the road out to Arichal Munai, the island's land's end.",
    photo: photos.dhanushkodi,
  },
  {
    slug: "ariyaman-beach",
    name: "Ariyaman Beach",
    description:
      "A quieter coastal escape for guests looking to slow down and enjoy the sea.",
    details:
      "Ariyaman Beach is on the mainland near Mandapam, before you cross Pamban Bridge, so it fits easily into the drive in or out.",
  },
  {
    slug: "rameshwaram-island",
    name: "Rameswaram Island",
    description:
      "Discover temples, beaches, viewpoints, historic places and local experiences across the island.",
    details:
      "Rameswaram sits on Pamban Island in the Ramanathapuram district of Tamil Nadu. With a car or a hired vehicle, most of the island's sights can be covered over a day or two from SHA Stays.",
    photo: photos.corridor,
  },
];

export const locationFacts = [
  { value: "Under 500 m", label: "Abdul Kalam Memorial" },
  { value: "5 km", label: "Ramanathaswamy Temple (by road)" },
  { value: "NH 87", label: "On the highway" },
  { value: "Rameswaram", label: "Tamil Nadu" },
] as const;

export const stayFacts = [
  { label: "Check-in", value: "12 pm" },
  { label: "Check-out", value: "11 am" },
  { label: "Rooms", value: "6" },
] as const;

export const dayPlan: { time: string; title: string; text: string; icon: IconName }[] = [
  {
    time: "Morning",
    title: "Temple visit",
    text: "Head to Ramanathaswamy Temple, about 5 km away by road.",
    icon: "sunrise",
  },
  {
    time: "Afternoon",
    title: "Abdul Kalam Memorial",
    text: "A meaningful stop, under 500 m from the stay.",
    icon: "sun",
  },
  {
    time: "Evening",
    title: "Pamban or Dhanushkodi",
    text: "The bridge, the sea and the island's edge.",
    icon: "sunset",
  },
  {
    time: "Night",
    title: "Return to SHA",
    text: "A quiet garden, a comfortable room, a good night's rest.",
    icon: "moon",
  },
];

export type Review = {
  name: string;
  text: string;
  /** e.g. "Google", "Booking.com". */
  source: string;
  /** Review title, copied from the source. */
  title?: string;
  /** Out of 5, exactly as shown on the source platform. */
  rating?: number;
  /** Score exactly as shown when the source is not out of 5. Agoda shows 10.0. */
  score?: string;
  /** What `score` is out of. */
  scoreOutOf?: number;
  url?: string;
  date?: string;
  /** Booking.com answer for what could be improved, copied as written. */
  improve?: string;
};

const agodaListing = contact.listings.find((url) => url.includes("agoda.com"));

/** Add genuine guest reviews only, copied word for word from the source. Never invent or edit them. */
export const reviews: Review[] = [
  {
    name: "musthaq rocks",
    text: "My partner and I had a really lovely stay here! It was so peaceful and relaxing, and we genuinely enjoyed our time here. The staff were incredibly kind and welcoming, which made the whole experience even better. We especially loved the beautiful garden and the calm atmosphere of the place. Having car parking available was also really convenient. Overall, it was a wonderful experience, and we'd happily recommend this place to anyone looking for a peaceful and comfortable stay. 😊",
    source: "Google",
    rating: 5,
    date: "28 October 2026",
    url: contact.googleMapsUrl,
  },
  {
    name: "Murali Prasad",
    text: "We had a fantastic 2-day stay as a family! Beautiful garden views, very friendly staff, and ample car parking. A peaceful and comfortable place to stay. Highly recommended! 😊❤️",
    source: "Google",
    rating: 5,
    date: "27 October 2026",
    url: contact.googleMapsUrl,
  },
  {
    name: "Aruvi Aravind",
    text: "Overall, my experience was excellent, and everyone treated me with great kindness and respect.",
    source: "Google",
    rating: 5,
    date: "27 October 2026",
    url: contact.googleMapsUrl,
  },
  {
    name: "Rafiq Md",
    text: "Good place to stay with family, Rooms were neat, Prime location, Reasonable price.",
    source: "Google",
    rating: 5,
    date: "26 October 2026",
    url: contact.googleMapsUrl,
  },
  {
    name: "Jp_Jp_390",
    text: "Good room stays and excellent service and Good stay",
    source: "Google",
    rating: 5,
    date: "25 October 2026",
    url: contact.googleMapsUrl,
  },
  {
    name: "Gayathri",
    title: "Value for money...",
    text: "It was a truly comfortable stay and we absolutely loved it. The staff were very warm, courteous and attentive, and the room was spotlessly clean and tidy. Altogether, it was a very good experience. Would definitely love to visit again.....",
    source: "Agoda",
    score: "10.0",
    scoreOutOf: 10,
    date: "October 2026",
    url: agodaListing,
  },
  {
    name: "Akhil",
    title: "Just Wow",
    text: "I highly recommend this place because of its prime location, making it easy to reach nearby attractions. If you have your own vehicle and prefer to stay away from the hustle and bustle of town and enjoy a peaceful atmosphere, this is a great choice. The cabins are simple, cute, and well-maintained, with good cleanliness. Another big plus is the friendly and helpful staff, whose warm behaviour makes the stay even more pleasant. Overall, a lovely place for a peaceful and comfortable stay.",
    source: "Agoda",
    score: "10.0",
    scoreOutOf: 10,
    date: "October 2026",
    url: agodaListing,
  },
  {
    name: "Adarsh",
    title: "Best and comfortable stay",
    text: "People are so gentle and helpful, and the stay is comfortable. They helped me to explore hidden places, and it's gem.",
    source: "Agoda",
    score: "10.0",
    scoreOutOf: 10,
    date: "October 2026",
    url: agodaListing,
  },
];

export const photoCredits: PhotoCredit[] = [
  photos.kalam.credit,
  photos.corridor.credit,
  photos.gopuram.credit,
  photos.pamban.credit,
  photos.dhanushkodi.credit,
];

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  /** Keeps the subject inside the shared 4:3 frame. */
  focus?: string;
};

export type GalleryGroup = {
  id: string;
  title: string;
  text: string;
  photos: GalleryPhoto[];
};

const gp = {
  gate: {
    src: "/images/gallery/outdoor-gate.webp",
    alt: "The front gate of SHA Stays, with the garden walkway and trees beyond",
    caption: "Front gate",
  },
  forecourt: {
    src: "/images/gallery/entrance-forecourt-night.webp",
    alt: "The SHA Stays entrance lit up at night, with a motorbike and an SUV parked in the open forecourt",
    caption: "Entrance and parking at night",
    focus: "object-[center_60%]",
  },
  archNight: {
    src: "/images/gallery/walkway-arch-night.webp",
    alt: "A paved garden walkway at SHA Stays at dusk, framed by lit arches, palms and potted plants",
    caption: "Garden walkway at dusk",
  },
  cottageNight: {
    src: "/images/gallery/king-cottage-night.webp",
    alt: "A SHA King Room cottage at night, with palms and soft garden lighting in front",
    caption: "A room at night",
    focus: "object-[center_55%]",
  },
  nightEntrance: {
    src: "/images/gallery/outdoor-night.webp",
    alt: "The SHA Stays entrance at night, with lights along the garden walkway",
    caption: "Entrance at night",
  },
  walkway: {
    src: "/images/gallery/outdoor-walkway.webp",
    alt: "A lighted walkway between the rooms at SHA Stays",
    caption: "Lighted walkway",
    focus: "object-center",
  },
  arch: {
    src: "/images/gallery/outdoor-arch.webp",
    alt: "The garden path at SHA Stays, shaded by trees between the rooms",
    caption: "Garden path",
  },
  tree: {
    src: "/images/gallery/outdoor-tree.webp",
    alt: "A tree wrapped in warm lights in the SHA Stays garden",
    caption: "Garden lights",
    focus: "object-[center_35%]",
  },
  swing: {
    src: "/images/gallery/outdoor-swing.webp",
    alt: "A wooden swing hanging from a tree in the SHA Stays garden",
    caption: "Garden swing",
    focus: "object-[center_62%]",
  },
  signboard: {
    src: "/images/gallery/highway-signboard.webp",
    alt: "The SHA Stays signboard beside the highway in Rameswaram, pointing travellers to the stay",
    caption: "Our signboard on the highway",
    focus: "object-[center_70%]",
  },
  kingRoom: {
    src: "/images/rooms/king-room.webp",
    alt: "SHA King Room with a king-size bed, air conditioning and a decorative door",
    caption: "SHA King Room",
  },
  kingBed: {
    src: "/images/rooms/king-bed.webp",
    alt: "King-size bed with white pillows in the SHA King Room",
    caption: "King-size bed",
    focus: "object-[center_42%]",
  },
  queenRoom: {
    src: "/images/rooms/queen-room.webp",
    alt: "SHA Queen Room with a queen-size bed, a chair and a wall-mounted television",
    caption: "SHA Queen Room",
  },
  queenBed: {
    src: "/images/rooms/queen-bed.webp",
    alt: "Queen-size bed with white pillows and a blue patterned curtain",
    caption: "Queen-size bed",
  },
  queenRoom2: {
    src: "/images/rooms/queen-room-2.webp",
    alt: "Another SHA Queen Room, with a queen-size bed, a bench and framed pictures",
    caption: "Another queen room",
  },
  queenBath: {
    src: "/images/rooms/queen-bathroom.webp",
    alt: "Private bathroom in a SHA Queen Room, with a shower and toilet",
    caption: "Private bathroom",
  },
  kingBath: {
    src: "/images/rooms/king-bathroom.webp",
    alt: "Washbasin and mirror in the SHA King Room bathroom",
    caption: "Washbasin, SHA King Room",
  },
  queenEntrance: {
    src: "/images/rooms/queen-entrance.webp",
    alt: "Two SHA Queen Room entrances, each with a short flight of steps and a small veranda",
    caption: "Queen room entrances",
  },
} satisfies Record<string, GalleryPhoto>;

export const galleryPhotos = gp;

export const galleryGroups: GalleryGroup[] = [
  {
    id: "the-stay",
    title: "The stay",
    text: "The gate, the garden walkway and the forecourt, by day and after dark.",
    photos: [gp.archNight, gp.gate, gp.forecourt, gp.cottageNight, gp.arch, gp.signboard],
  },
  {
    id: "rooms",
    title: "Rooms",
    text: "Two SHA King Rooms and four SHA Queen Rooms, each with a private bathroom.",
    photos: [gp.kingRoom, gp.kingBed, gp.queenRoom, gp.queenBath, gp.queenBed, gp.queenRoom2, gp.kingBath, gp.queenEntrance],
  },
  {
    id: "garden",
    title: "Garden and evenings",
    text: "Lights in the trees, a swing, and the garden after dark.",
    photos: [gp.nightEntrance, gp.tree, gp.swing, gp.walkway],
  },
];

/** Home page gallery, in order: exterior, best room, bed, bathroom, garden, night. */
export const homeGallery: GalleryPhoto[] = [gp.gate, gp.kingRoom, gp.queenBed, gp.queenBath, gp.archNight, gp.forecourt];

export const aboutPhotos: GalleryPhoto[] = [gp.nightEntrance, gp.kingRoom, gp.queenRoom, gp.arch];

export const pillars = [
  {
    title: "Peace",
    text: "A calmer place to stay.",
  },
  {
    title: "Location",
    text: "Conveniently located for exploring Rameswaram.",
  },
  {
    title: "Comfort",
    text: "A simple, comfortable and welcoming stay.",
  },
] as const;
