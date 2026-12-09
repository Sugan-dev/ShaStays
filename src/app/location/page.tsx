import { ButtonLink, TextLink } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { FinalCta } from "@/components/FinalCta";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { LazyImage } from "@/components/LazyImage";
import { MapPanel } from "@/components/MapPanel";
import { PageHero } from "@/components/PageHero";
import { faqPageGraph } from "@/lib/faq";
import { locationFaqs } from "@/lib/faqs/location";
import { pageMeta } from "@/lib/seo";
import { contact, lateArrival, locationFacts, parkingLine, photos, places, publicAddress, site } from "@/lib/site";
import { cx, hasWhatsapp, whatsappAvailability, whatsappHref } from "@/lib/links";

export const metadata = pageMeta({
  title: "Stay Near Abdul Kalam Memorial, Rameswaram",
  description:
    "SHA Stays is on NH 87, Rameswaram, under 500 m from the Abdul Kalam Memorial and 5 km by road from Ramanathaswamy Temple. Free, secured parking. Enquire.",
  path: "/location",
});

const arrival: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Driving in from the mainland",
    text: "Cross Pamban Bridge onto the island and stay on NH 87 towards Rameswaram town. SHA Stays is under 500 m from the Abdul Kalam Memorial, before you reach the temple area. Use Get Directions for the exact pin.",
    icon: "road",
  },
  {
    title: "To Ramanathaswamy Temple",
    text: "About 5 km by road. It is a short drive, not a walk, so plan to go by car or another vehicle.",
    icon: "temple",
  },
  {
    title: "By train",
    text: "Rameswaram Railway Station is the nearest station, about 5 km by road from SHA Stays (approximate).",
    icon: "pin",
  },
];

const distances: { place: string; distance: string; note: string; href?: string }[] = [
  { place: "Dr. A.P.J. Abdul Kalam Memorial", distance: "Under 500 m", note: "A short walk.", href: "/experience#abdul-kalam-memorial" },
  { place: "Ramanathaswamy Temple", distance: "About 5 km by road", note: "A short drive, not a walk.", href: "/experience#ramanathaswamy-temple" },
  { place: "Rameswaram Railway Station", distance: "About 5 km by road", note: "Approximate." },
  { place: "Pamban Bridge", distance: "About 8 km by road (Pamban road bridge)", note: "Approximate.", href: "/experience#pamban-bridge" },
  { place: "Dhanushkodi (ruined town)", distance: "About 23 km by road", note: "Approximate.", href: "/experience#dhanushkodi" },
  { place: "Arichal Munai (land\u2019s end)", distance: "About 28 km by road", note: "Approximate.", href: "/experience#dhanushkodi" },
];

const memorial = places.find((place) => place.slug === "abdul-kalam-memorial");

export default function LocationPage() {
  return (
    <>
      <JsonLd data={faqPageGraph(locationFaqs)} />
      <PageHero
        eyebrow="Location · Rameswaram, Tamil Nadu"
        title="Stay near the Dr. A.P.J. Abdul Kalam Memorial, Rameswaram"
        crumb="Location"
        path="/location"
      >
        SHA Stays is on NH 87, Rameswaram, under 500 m from the Dr. A.P.J. Abdul Kalam Memorial and about 5 km by road from Ramanathaswamy Temple. Parking is free, secured and on site. It is easy to reach by car, taxi or van.
      </PageHero>
      <section className="py-16 md:py-20">
        <Container className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <dl className="grid grid-cols-2 gap-3 sm:gap-6">
              {locationFacts.map((fact) => (
                <div key={fact.label} className="min-w-0 rounded-card bg-paper p-4 ring-1 ring-line sm:p-6">
                  <dt className="font-serif text-2xl text-forest sm:text-3xl">{fact.value}</dt>
                  <dd className="mt-1 text-sm break-words text-muted">{fact.label}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-muted">
              The temple distance is by road: Ramanathaswamy Temple is a short drive from SHA Stays. The Abdul Kalam Memorial is a short walk.
            </p>
            <address className="mt-8 flex gap-3 not-italic">
              <Icon name="pin" className="mt-1 text-forest" />
              <span>
                <span className="block font-medium text-forest">{site.name}</span>
                <span className="block text-muted">{publicAddress}</span>
              </span>
            </address>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={contact.directionsUrl} variant="forest" external icon="pin">
                Get Directions
              </ButtonLink>
              <ButtonLink href="/book">Check Availability</ButtonLink>
              <ButtonLink
                href={whatsappHref(whatsappAvailability)}
                variant="outline"
                external={hasWhatsapp()}
                icon="whatsapp"
              >
                Message Us on WhatsApp
              </ButtonLink>
            </div>
          </div>
          <MapPanel />
        </Container>
      </section>

      <section className="border-y border-line bg-paper py-16 md:py-20">
        <Container>
          <h2 className="max-w-2xl font-serif text-4xl leading-[1.05] text-forest md:text-5xl">Getting to SHA Stays</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {arrival.map((item) => (
              <li key={item.title} className="flex gap-5 border-t border-line pt-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand/70 text-forest">
                  <Icon name={item.icon} />
                </span>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-forest">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-serif text-4xl leading-[1.05] text-forest md:text-5xl">Distances from SHA Stays</h2>
          <div className="mt-8 min-w-0 max-w-full overflow-x-auto overscroll-x-contain contain-paint rounded-panel border border-line bg-paper">
            <table className="w-full min-w-[36rem] text-left text-sm">
              <caption className="sr-only">Distances measured from SHA Stays</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="p-4 font-medium text-muted md:px-6">From SHA Stays to</th>
                  <th scope="col" className="p-4 font-medium text-muted md:px-6">Distance</th>
                  <th scope="col" className="p-4 font-medium text-muted md:px-6">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {distances.map((row) => (
                  <tr key={row.place}>
                    <th scope="row" className="p-4 font-medium text-charcoal md:px-6">
                      {row.href ? (
                        <TextLink href={row.href}>{row.place}</TextLink>
                      ) : (
                        row.place
                      )}
                    </th>
                    <td className="p-4 text-muted md:px-6">{row.distance}</td>
                    <td className="p-4 text-muted md:px-6">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted">
            Distances are measured from SHA Stays. Rows marked approximate are rounded.
          </p>
        </Container>
      </section>

      {memorial ? (
        <section className="py-16 md:py-20">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <figure>
              <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-sand">
                <LazyImage
                  src={photos.kalam.src}
                  alt={photos.kalam.alt}
                  fill
                  className={cx("object-cover", photos.kalam.fit)}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">
                The Dr. A.P.J. Abdul Kalam Memorial, Rameswaram (photo via Wikimedia Commons).
              </figcaption>
            </figure>
            <div>
              <p className="eyebrow text-terracotta-deep">Under 500 m from SHA Stays</p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.05] text-forest md:text-5xl">
                Visiting the Abdul Kalam Memorial?
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">{memorial.details}</p>
              <p className="mt-4 leading-relaxed text-muted">
                From here, the rest of the island is within easy reach: the temple, Pamban Bridge and Dhanushkodi.
              </p>
              <div className="mt-6">
                <TextLink href="/experience">Places to visit in Rameswaram</TextLink>
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="pb-20">
        <Container>
          <article className="rounded-panel bg-forest px-8 py-10 text-ivory md:px-12">
            <h2 className="font-serif text-4xl text-white">Arriving by Road?</h2>
            <p className="mt-3 font-serif text-2xl text-sand">You&apos;re already on the right route.</p>
            <p className="mt-4 max-w-2xl leading-relaxed text-sand/90">
              {parkingLine} A good fit for families and road-trip groups. There is CCTV on site.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-sand/90">
              Check-in is 12 pm and check-out is 11 am. {lateArrival}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ButtonLink href="/rooms" variant="sand">
                See the family rooms
              </ButtonLink>
              <TextLink href="/private-resort" light>
                Book all six rooms for a group
              </TextLink>
            </div>
          </article>
        </Container>
      </section>
      <section className="pb-20 md:pb-28" id="faq">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="font-serif text-4xl text-forest md:text-6xl">Before you travel</h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {locationFaqs.map((item) => (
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
