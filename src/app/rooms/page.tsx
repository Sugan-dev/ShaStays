import { ButtonLink, TextLink } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { FinalCta } from "@/components/FinalCta";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { RoomCard } from "@/components/RoomCard";
import Link from "next/link";
import { faqPageGraph } from "@/lib/faq";
import { roomsFaqs } from "@/lib/faqs/rooms";
import {
  inEveryRoom,
  mattressNote,
  parkingLine,
  policies,
  propertyAmenities,
  roomPriceLabel,
  roomSize,
  rooms,
  sharedAmenities,
  site,
  stayFacts,
  type Room,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { hasWhatsapp, whatsappAvailability, whatsappHref } from "@/lib/links";
import { AmenityList } from "@/components/AmenityList";

const comparison: { label: string; value: (room: Room) => string }[] = [
  { label: "Bed", value: (room) => room.bed },
  { label: "Rooms of this type", value: (room) => room.countLabel },
  { label: "Sleeps", value: (room) => room.sleepsPlan },
  { label: "Extra bed", value: () => "Subject to availability" },
  { label: "Room size", value: () => roomSize.label },
  { label: "Price", value: (room) => roomPriceLabel(room.priceFrom) },
  { label: "In the room", value: () => sharedAmenities.map((item) => item.label).join(", ") },
];

export const metadata = pageMeta({
  title: "Family Rooms in Rameswaram with AC and Parking",
  description:
    "Family rooms in Rameswaram at SHA Stays. AC rooms and easy on-site parking on NH 87, under 500 m from the Abdul Kalam Memorial. Enquire to book.",
  path: "/rooms",
});

export default function RoomsPage() {
  return (
    <>
      <JsonLd data={faqPageGraph(roomsFaqs)} />
      <PageHero eyebrow="Six rooms at SHA Stays" title="Family rooms in Rameswaram" crumb="Rooms" path="/rooms">
        <p>
          SHA Stays has six AC rooms in Rameswaram: two SHA King Rooms (3 in the bed, up to 4 with an extra bed) and four SHA Queen Rooms (2 in the bed, up to 3 with an extra bed). The extra bed is subject to availability.
        </p>
        <p className="mt-4">
          <Link href="/location" className="underline decoration-transparent underline-offset-4 hover:decoration-current">
            SHA Stays is on NH 87, under 500 m from the Abdul Kalam Memorial and about 5 km by road from Ramanathaswamy Temple (a short drive, not a walk).
          </Link>
        </p>
        <p className="mt-4">{parkingLine}</p>
      </PageHero>
      <section className="py-16 md:py-24">
        <Container className="space-y-20 md:space-y-28">
          {rooms.map((room, index) => (
            <div key={room.slug} className="reveal">
              <RoomCard room={room} layout="row" reverse={index % 2 === 1} heading="h2" detail />
            </div>
          ))}
        </Container>
      </section>
      <section className="pb-16 md:pb-20" aria-labelledby="compare-rooms">
        <Container>
          <h2 id="compare-rooms" className="font-serif text-3xl text-forest md:text-4xl">
            Compare the rooms
          </h2>
          <div className="mt-6 min-w-0 max-w-full overflow-x-auto overscroll-x-contain contain-paint rounded-panel border border-line bg-paper">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <caption className="sr-only">SHA King Room and SHA Queen Room compared</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 font-medium text-muted md:px-6">
                    <span className="sr-only">Detail</span>
                  </th>
                  {rooms.map((room) => (
                    <th key={room.slug} scope="col" className="p-4 font-serif text-xl font-medium text-forest md:px-6">
                      <Link href={`/rooms/${room.slug}`} className="underline decoration-transparent underline-offset-4 hover:decoration-current">
                        {room.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="p-4 font-medium text-charcoal md:px-6">
                      {row.label}
                    </th>
                    {rooms.map((room) => (
                      <td key={room.slug} className="p-4 text-muted md:px-6">
                        {row.value(room)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {site.showRoomPrices
              ? "Rates are starting prices per night and vary by date; we confirm the rate with availability when you enquire."
              : "The rate depends on your dates, and it can be higher in busy periods. We confirm the price when you enquire."}
          </p>
        </Container>
      </section>
      <section className="pb-20 md:pb-28">
        <Container className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-panel border border-line bg-paper p-7 md:p-10">
            <h2 className="font-serif text-3xl text-forest md:text-4xl">In every room</h2>
            <AmenityList amenities={inEveryRoom} className="mt-6" />
            <h3 className="mt-8 font-serif text-2xl text-forest">Around the property</h3>
            <AmenityList amenities={propertyAmenities} className="mt-4" />
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">{mattressNote}</p>
            <h3 className="mt-8 font-serif text-2xl text-forest">House policies</h3>
            <dl className="mt-4 divide-y divide-line border-y border-line text-sm">
              {policies.map((policy) => (
                <div key={policy.label} className="grid grid-cols-[8rem_1fr] gap-4 py-3">
                  <dt className="font-medium text-charcoal">{policy.label}</dt>
                  <dd className="text-muted">{policy.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col rounded-panel bg-forest p-7 text-ivory md:p-10">
            <dl className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {stayFacts.map((fact) => (
                <div key={fact.label} className="border-b border-white/10 pb-4">
                  <dt className="text-sm text-sand/80">{fact.label}</dt>
                  <dd className="mt-1 font-serif text-3xl text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book">Check Availability</ButtonLink>
              <ButtonLink href={whatsappHref(whatsappAvailability)} variant="ghost" external={hasWhatsapp()} icon="whatsapp">
                WhatsApp Us
              </ButtonLink>
            </div>
            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm leading-relaxed text-sand/90">
                Travelling as a group of 15 to 21 guests? Book all six rooms as a private group stay.
              </p>
              <div className="mt-2">
                <TextLink href="/private-resort" light>
                  Enquire About Group Stays
                </TextLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <section className="pb-20 md:pb-28" id="faq">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-serif text-4xl text-forest md:text-6xl">Before you book</h2>
            <p className="mt-4 leading-relaxed text-muted">Practical answers about the rooms.</p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {roomsFaqs.map((item) => (
              <details key={item.question} className="group">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4 text-left font-medium text-charcoal">
                  {item.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-lg text-forest transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="max-w-xl pb-5 leading-relaxed text-muted">{item.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
      <FinalCta />
    </>
  );
}
