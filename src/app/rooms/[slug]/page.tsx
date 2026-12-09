import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AmenityList } from "@/components/AmenityList";
import { ButtonLink, TextLink } from "@/components/Buttons";
import { Container } from "@/components/Container";
import { FinalCta } from "@/components/FinalCta";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { LazyImage } from "@/components/LazyImage";
import {
  formatRupees,
  getRoom,
  mattressNote,
  propertyAmenities,
  roomFacts,
  roomSize,
  rooms,
  site,
  stayFacts,
  whereYouStay,
} from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { cx, hasWhatsapp, whatsappHref, whatsappRoom } from "@/lib/links";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) return {};
  const descriptions: Record<string, string> = {
    "sha-king-room":
      "SHA King Room at SHA Stays, Rameswaram: king-size bed, AC, private bathroom and Wi-Fi. Base 3, max 4 (3 in the bed, up to 4 with an extra bed).",
    "sha-queen-room":
      "SHA Queen Room at SHA Stays, Rameswaram: queen-size bed, AC, private bathroom and Wi-Fi. Base 2, max 3 (2 in the bed, up to 3 with an extra bed).",
  };
  return pageMeta({
    title: `${room.name} in Rameswaram`,
    description: descriptions[room.slug] ?? `${room.name} at SHA Stays, Rameswaram.`,
    path: `/rooms/${room.slug}`,
  });
}

export default async function RoomPage({ params }: Props) {
  const { slug } = await params;
  const room = getRoom(slug);
  if (!room) notFound();

  const other = rooms.find((item) => item.slug !== room.slug);
  const forestPanel = room.number === "01";

  return (
    <>
      <section className="border-b border-line bg-paper">
        <Container className="grid items-end gap-10 py-14 md:py-20 lg:grid-cols-2">
          <div>
            <Breadcrumbs
              items={[
                { name: "Rooms", path: "/rooms" },
                { name: room.name, path: `/rooms/${room.slug}` },
              ]}
            />
            <p className="eyebrow text-terracotta-deep">
              {room.bed} · {room.countLabel} · Rameswaram
            </p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.02] text-forest md:text-7xl">{room.name}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{room.description}</p>
            <p className="mt-4 text-muted">
              {site.showRoomPrices ? (
                <>
                  From <span className="font-serif text-3xl text-forest">{formatRupees(room.priceFrom)}</span> / night
                </>
              ) : (
                <span className="font-medium text-forest">Price on enquiry</span>
              )}
              {" · "}
              {room.sleeps} · {roomSize.label}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`/book?room=${room.slug}`}>Check Availability</ButtonLink>
              <ButtonLink
                href={whatsappHref(whatsappRoom(room.name))}
                variant="outline"
                external={hasWhatsapp()}
                icon="whatsapp"
              >
                Message Us on WhatsApp
              </ButtonLink>
            </div>
          </div>
          {room.image ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-panel">
              <Image
                src={room.image}
                alt={room.photos[0]?.alt ?? room.name}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
                priority
              />
            </div>
          ) : (
            <div
              className={cx(
                "flex min-h-64 flex-col justify-between rounded-panel p-8",
                forestPanel ? "bg-forest text-sand" : "bg-sand text-forest",
              )}
            >
              <span
                className={cx("font-serif text-7xl", forestPanel ? "text-white/40" : "text-forest/60")}
                aria-hidden="true"
              >
                {room.number}
              </span>
              <p className={cx("font-serif text-3xl", forestPanel ? "text-white" : "text-forest")}>
                Comfort, kept simple.
              </p>
            </div>
          )}
        </Container>
      </section>

      {room.photos.length > 1 ? (
        <section className="py-16 md:py-20">
          <Container>
            <h2 className="font-serif text-4xl text-forest">A closer look</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {room.photos.slice(1).map((photo) => (
                <figure key={photo.src} className="relative aspect-[4/3] overflow-hidden rounded-card bg-sand">
                  <LazyImage
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover object-center"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </figure>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="pb-16 md:pb-20">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-serif text-4xl text-forest">In the room</h2>
            <AmenityList amenities={room.amenities} className="mt-6 max-w-lg" />
            <h3 className="mt-8 font-serif text-2xl text-forest">Around the property</h3>
            <AmenityList amenities={propertyAmenities} className="mt-4 max-w-lg" />
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted">{mattressNote}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">{room.occupancyNote}</p>
            <h2 className="mt-12 font-serif text-3xl text-forest">Where you&apos;ll stay</h2>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">{whereYouStay}</p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <TextLink href="/location">Location and directions</TextLink>
              <TextLink href="/private-resort">Travelling as a group? Book the entire property</TextLink>
            </div>
          </div>
          <aside className="h-fit rounded-panel bg-sand/70 p-7">
            <h2 className="font-serif text-3xl text-forest">Plan the stay</h2>
            <dl className="mt-5 space-y-3">
              {[
                ...roomFacts(room),
                { label: "Rooms of this type", value: room.countDetail },
                ...stayFacts.filter((fact) => fact.label !== "Rooms"),
              ].map((fact) => (
                <div key={fact.label} className="flex items-baseline justify-between gap-4 border-b border-forest/10 pb-3">
                  <dt className="text-sm text-muted">{fact.label}</dt>
                  <dd className="font-medium text-forest">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-col gap-3">
              <ButtonLink href={`/book?room=${room.slug}`}>Check Availability</ButtonLink>
              <ButtonLink
                href={whatsappHref(whatsappRoom(room.name))}
                variant="outline"
                external={hasWhatsapp()}
                icon="whatsapp"
              >
                Message Us on WhatsApp
              </ButtonLink>
            </div>
          </aside>
        </Container>
      </section>

      {other ? (
        <section className="pb-16 md:pb-20">
          <Container>
            <Link
              href={`/rooms/${other.slug}`}
              className="group flex items-center justify-between gap-6 rounded-panel bg-forest px-8 py-8 text-ivory transition hover:bg-forest-soft"
            >
              <span>
                <span className="eyebrow text-sand">Also at SHA Stays</span>
                <span className="mt-2 block font-serif text-4xl text-white">{other.name}</span>
              </span>
              <Icon name="arrow" className="h-6 w-6 transition-transform motion-safe:group-hover:translate-x-1" />
            </Link>
          </Container>
        </section>
      ) : null}
      <FinalCta />
    </>
  );
}
