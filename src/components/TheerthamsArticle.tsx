import Link from "next/link";
import { theerthamsFaqs } from "@/lib/faqs/theerthams";

const templeUrl = "https://rameswaramramanathar.hrce.tn.gov.in/";

const order = [
  "Mahalakshmi Theertham",
  "Savithri (Savitri) Theertham",
  "Gayathri (Gayatri) Theertham",
  "Saraswathi (Saraswati) Theertham",
  "Sethu Madhava Theertham",
  "Gandhamadana Theertham",
  "Kavacha Theertham",
  "Gavaya Theertham",
  "Nala Theertham",
  "Neela Theertham",
  "Sanku Theertham",
  "Sakkara (Chakra) Theertham",
  "Brahmahathi Vimochana Theertham",
  "Sooriya (Surya) Theertham",
  "Chandra Theertham",
  "Ganga Theertham",
  "Yamuna Theertham",
  "Gaya Theertham",
  "Siva Theertham",
  "Sathyamirtha Theertham",
  "Sarva Theertham",
  "Kodi Theertham",
];

function TempleLink({ children }: { children: string }) {
  return (
    <a href={templeUrl} className="underline decoration-transparent underline-offset-4 hover:decoration-current">
      {children}
    </a>
  );
}

const h2 = "pt-6 font-serif text-4xl leading-tight text-forest";

export function TheerthamsArticle() {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-charcoal/85">
      <p>
        The 22 theerthams are sacred wells inside Ramanathaswamy Temple in Rameswaram. Pilgrims bathe in them along a set route, and many do so before darshan. This guide covers the list, the commonly cited bathing order, the official bathing hours, what to carry, and how the wells differ from Agni Theertham. Timings and tickets can change, so confirm them on the <TempleLink>official temple site</TempleLink> or at the counter before you go.
      </p>

      <h2 className={h2}>The 22 theerthams are not the same as Agni Theertham, or every holy water on the island</h2>
      <p>
        The official Arulmigu Ramanathaswamy Temple HR&CE site says there are 22 holy theerthams inside the temple premises. Tamil Nadu Tourism also notes 22 theerthams inside the temple.
      </p>
      <p>
        Agni Theertham is different. It is the sea off the temple’s eastern side, not one of the 22 wells.
      </p>
      <p>
        You may see other numbers too. Tradition speaks of many more theerthams in and around Rameswaram: you will see 64 in accounts of the Sethu Puranam, and 24 important ones in Skanda Purana and academic summaries, of which 22 are inside the temple. These counts describe different things. The temple’s own list of holy theerthams names many more than 22, inside and outside the temple, and it is not a bathing order. For “22 inside the premises”, the official page is the authority.
      </p>
      <p>The 22 are sometimes associated with the 22 arrows in Rama’s quiver. Treat that as tradition.</p>

      <h2 className={h2}>How the 22-theertham bath usually works</h2>
      <p>This is custom plus the official hours, not an official rule:</p>
      <ol className="list-decimal space-y-2 pl-5">
        <li>Many pilgrims bathe at Agni Theertham (the sea) first.</li>
        <li>You then enter the temple and buy a theertham ticket at a temple counter. The price and the exact counter are reported differently by different sources, so confirm on the day.</li>
        <li>Attendants draw water and pour it over you at each well, along a set route.</li>
        <li>You change into dry clothes.</li>
        <li>You go for darshan, if that is your plan.</li>
      </ol>
      <p>Whether the bath is needed for darshan is reported as a devotional practice, not a condition of darshan. Confirm on the day.</p>
      <p>
        <strong>How long it takes:</strong> it depends on the queue. Visitors report anything from under an hour to around two hours when it is busy. Allow more time at weekends and during a busy festival period for pilgrims in the region.
      </p>

      <h2 className={h2}>Official timings, and a note for Vaikunta Ekadasi (20 December 2026)</h2>
      <div className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain contain-paint rounded-panel border border-line">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <caption className="sr-only">Official temple hours</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="p-4 font-medium text-muted">What</th>
              <th scope="col" className="p-4 font-medium text-muted">Hours (as on the official HR&CE site, checked 9 Dec 2026)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            <tr>
              <th scope="row" className="p-4 font-medium text-charcoal">Bathing in the 22 theerthams</th>
              <td className="p-4 text-muted">5.30 am to 12.30 pm and 3.00 pm to 7.00 pm</td>
            </tr>
            <tr>
              <th scope="row" className="p-4 font-medium text-charcoal">Darshan</th>
              <td className="p-4 text-muted">4 am to 1 pm and 3 pm to 8 pm</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Some popular pages still list older bathing windows (5.30 am to 12.00 pm and 3.30 pm to 6.00 pm). The windows in the table are the ones on the official HR&CE site. Please check the <TempleLink>official temple site</TempleLink> before you go, especially during a festival period.
      </p>
      <p>
        Sunday 20 December 2026 is Vaikunta Ekadasi, mainly a festival at Vishnu temples. It is a busy festival period for pilgrims in the region, so allow extra time. We have not found special festival hours for the theerthams; use the standard windows above and re-check them around 20 December 2026 and other festival dates.
      </p>

      <h2 className={h2}>The 22 theerthams: commonly cited order</h2>
      <p className="italic">
        This is the commonly cited order, not an official HR&CE list. Published lists differ in the middle. Follow the temple’s signboards and staff on the day.
      </p>
      <div className="min-w-0 max-w-full overflow-x-auto overscroll-x-contain contain-paint rounded-panel border border-line">
        <table className="w-full min-w-[24rem] text-left text-sm">
          <caption className="sr-only">Commonly cited order of the 22 theerthams</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="p-4 font-medium text-muted">No.</th>
              <th scope="col" className="p-4 font-medium text-muted">Theertham</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {order.map((name, index) => (
              <tr key={name}>
                <th scope="row" className="p-4 font-medium text-charcoal">{index + 1}</th>
                <td className="p-4 text-muted">{name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Most accounts start at Mahalakshmi Theertham and end at Kodi Theertham. Spellings vary between sources (for example Sanku, Sangu and Sankha; Sakkara and Chakra; Sooriya and Surya). Devotees believe the bath is purifying, and the stories linked to the wells, including those of Krishna and Rama, are widely retold. We do not claim a separate benefit for each well.
      </p>

      <h2 className={h2}>The ticket: reported, confirm on the day</h2>
      <p>
        A theertham ticket is usually bought at a temple ticket counter. Prices are widely repeated online, but we could not find one printed on the public HR&CE page, so we do not quote a price here. Sources also disagree on which gate has the counter; ask at the entrance if you are unsure. Online booking is reported both ways, so start from the <TempleLink>official HR&CE temple site</TempleLink>, not from an advert or a lookalike booking site, and confirm on the day. Do not pay on unofficial sites.
      </p>

      <h2 className={h2}>What to wear and what to carry</h2>
      <p>Everything in this list is reported practice. Confirm on the day and follow what staff ask.</p>
      <ul className="list-disc space-y-2 pl-5">
        <li>Clothes you can get wet that stay modest when wet.</li>
        <li>A full dry change for darshan. Wet clothes are widely reported as not used for the sanctum.</li>
        <li>A towel and a bag for wet clothes.</li>
        <li>Small change for the ticket counter.</li>
        <li>A time buffer.</li>
      </ul>
      <p>
        No specific official dress rule was found on the official hours page. Other sources commonly describe modest traditional dress: for men, a dhoti or veshti, or trousers and a shirt; for women, a saree, salwar kameez or churidar with a dupatta. Shorts and sleeveless tops may be refused. A changing space is reported inside the campus, and how private it is varies by account. Lockers, phones, photography, leather items and footwear are also commonly reported as restricted; confirm each on the day. You may be offered an attendant or guide for a fee; fees reported online vary, so confirm on the day and agree nothing you do not need.
      </p>

      <h2 className={h2}>Tips for families and first-timers</h2>
      <ul className="list-disc space-y-2 pl-5">
        <li>Go in the earlier part of a bathing window if you can.</li>
        <li>Festival days take longer.</li>
        <li>Elderly or less mobile family members may find the wet corridors demanding. Take it slowly.</li>
      </ul>

      <h2 className={h2}>After the bath: a calm place to stay</h2>
      <p>
        SHA Stays is a six-room, garden-view stay on NH 87, Rameswaram, about 5 km by road from Ramanathaswamy Temple (a short drive, not a walk), with family rooms and free, secured on-site parking for 4 cars; a mini van fits. You book direct.
      </p>
      <p>
        <Link href="/rooms" className="underline decoration-transparent underline-offset-4 hover:decoration-current">See the family rooms</Link>
        {" · "}
        <Link href="/location" className="underline decoration-transparent underline-offset-4 hover:decoration-current">Directions and parking</Link>
        {" · "}
        <Link href="/book" className="underline decoration-transparent underline-offset-4 hover:decoration-current">Check availability</Link>
        {" · "}
        <Link href="/experience" className="underline decoration-transparent underline-offset-4 hover:decoration-current">Places to visit in Rameswaram</Link>
      </p>

      <h2 className={h2}>Frequently asked questions</h2>
      <div className="divide-y divide-line border-y border-line">
        {theerthamsFaqs.map((item, index) => (
          <div key={item.question} className="py-5">
            <h3 className="font-medium text-charcoal">{`${index + 1}. ${item.question}`}</h3>
            <p className="mt-2">{item.answer}</p>
          </div>
        ))}
      </div>

      <h2 className={h2}>Before you go</h2>
      <p>
        Check hours and any official e-services on the <TempleLink>official Arulmigu Ramanathaswamy Temple HR&CE site</TempleLink>. The 22-theertham count and the bathing hours above come from that site, as checked on 9 Dec 2026.
      </p>
      <p className="italic">
        Theertham (தீர்த்தம்) — a holy water source, here the sacred wells. Theertha snanam (தீர்த்த ஸ்நானம்) — the bath in the theerthams.
      </p>
    </div>
  );
}
