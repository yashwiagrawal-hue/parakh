import { ChevronDown, Eye, FileText, Languages, Lock, Scale, ShieldAlert, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import ChatWidget from "@/components/ChatWidget";
import Logo from "@/components/Logo";
import LoopVideo from "@/components/LoopVideo";
import { formatINR } from "@/lib/format";
import { priceAt } from "@/lib/pricing";
import { SEED_JEWELLER } from "@/lib/seed";

// The hero card's numbers come from the real pricing engine so they are internally consistent.
const SAMPLE = { weight: 18, making: 9, stones: 8500 };
const sample = priceAt(SAMPLE.weight, {
  ratePer10g: SEED_JEWELLER.rate22k,
  weightMin: SAMPLE.weight,
  weightMax: SAMPLE.weight,
  makingPct: SAMPLE.making,
  wastagePct: 0,
  stones: SAMPLE.stones,
  gstPct: 3,
});

const NAV = ["How it works", "Features", "For Jewellers", "Pricing"];

const FEATURES = [
  { icon: Zap, title: "Save time", text: "No more manual calculations" },
  { icon: ShieldCheck, title: "Build trust", text: "Customers see a clear breakup" },
  { icon: TrendingUp, title: "Reduce risk", text: "Add rate-lock terms" },
];

const STEPS = [
  { title: "Paste the enquiry", time: "20 sec", text: "Drop in the customer's WhatsApp message and photo. Parakh picks out the weight, purity and type of piece for you to check." },
  { title: "Pick the design", time: "30 sec", text: "Choose from your catalogue, then confirm the weight range, making charges, wastage and stones." },
  { title: "Review the price", time: "30 sec", text: "See every line priced from today's rate: gold, making, stones and GST, with your rate next to IBJA." },
  { title: "Send the link", time: "10 sec", text: "Copy the link or open WhatsApp with a ready-written message. Your customer opens it on any phone." },
];

const FEATURE_LIST = [
  { icon: FileText, title: "Full price breakup", text: "Gold, making charges, wastage, stones and GST on separate lines, for a single weight or a weight range." },
  { icon: Scale, title: "IBJA comparison", text: "Your gold rate is shown beside the IBJA benchmark with the difference in rupees, so nothing is hidden." },
  { icon: Lock, title: "Written rate-lock terms", text: "Every quote states how long the rate is held, the advance needed and the exact date it ends." },
  { icon: Languages, title: "Reads real enquiries", text: "Understands messages like “22 kt anguthi 5 gram” or “jhumka 8 gm”, in English or Hinglish. You confirm every field." },
  { icon: ShieldAlert, title: "Rate safety checks", text: "Catches a per-gram rate typed as per 10 g, or a rate more than 10% away from IBJA, before a quote goes out." },
  { icon: Eye, title: "Know when it's opened", text: "Each quote moves from Sent to Viewed when your customer opens the link, so you know when to follow up." },
];

const FOR_JEWELLER = [
  "Quote in under 2 minutes instead of working it out by hand",
  "The same pricing method for every staff member and every customer",
  "Rates are saved with each quote, so a sent price never changes by mistake",
  "A professional, branded quote that stands out from a plain text reply",
];

const FOR_CUSTOMER = [
  "Sees exactly what they are paying for, line by line",
  "Can compare your gold rate with the IBJA benchmark",
  "Knows the rate is held, until when, and for what advance",
  "Opens it on any phone from WhatsApp and can download a PDF",
];

const PLAN_NOW = [
  "Unlimited quotes and quote links",
  "Full price breakup with IBJA comparison",
  "Written rate-lock terms with expiry date",
  "WhatsApp sharing and PDF download",
  "Ring, necklace, earring and bracelet designs, plus custom pieces",
];

const PLAN_LATER = [
  "Suggested gold rate from live market data",
  "Collect advances by UPI from the quote page",
  "Separate logins for your staff",
  "Customer history and rate-lock reminders",
];

const FAQ: [string, string][] = [
  ["Does my customer need to install anything?", "No. The quote opens in any phone browser straight from WhatsApp, and they can download it as a PDF."],
  ["Where does the gold rate come from?", "You enter today's rate and the IBJA benchmark yourself. Parakh shows both on the quote and warns you if they are far apart."],
  ["Can the price change after I send a quote?", "No. The rate and every line are saved with the quote when you create the link. To change anything, create a new quote."],
  ["What does my customer see?", "Their design, weight, every price line, your rate beside IBJA and the rate-lock terms. Each link has a random, hard-to-guess code, and the customer's phone number is never shown on it."],
  ["What does it cost?", "Nothing during early access. If paid plans are introduced, you will be told the price before anything is charged."],
];

const anchor = (n: string) => `#${n.toLowerCase().replace(/\s+/g, "-")}`;
const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/** A real photograph that fills its relatively positioned, fixed-ratio parent. */
function Photo({ name, alt, sizes, className = "", position = "center" }: { name: string; alt: string; sizes: string; className?: string; position?: string }) {
  return <Image src={`/media/photos/${name}.jpg`} alt={alt} fill sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: position }} />;
}

/** One ruled line of a price slip: label ..... amount. */
function Leader({ label, sub, value, strong }: { label: ReactNode; sub?: string; value: string; strong?: boolean }) {
  return (
    <div className={`leader ${strong ? "font-semibold" : ""}`}>
      <span>
        {label}
        {sub && <span className="block text-xs font-normal text-muted">{sub}</span>}
      </span>
      <i aria-hidden className="leader-dots" />
      <span className="tnum">{value}</span>
    </div>
  );
}

/** A small cut-stone marker, used as the bullet everywhere. */
function Diamond({ light }: { light?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className={`mt-[0.55em] h-2.5 w-2.5 shrink-0 ${light ? "text-[#E3CB9A]" : "text-gold"}`}>
      <path d="M6 0l6 6-6 6-6-6z" fill="currentColor" />
    </svg>
  );
}

function Heading({ title, text, light }: { title: string; text?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <h2 className={`text-[2rem] leading-[1.12] sm:text-[2.6rem] ${light ? "!text-on-forest" : ""}`}>{title}</h2>
      {text && <p className={`mt-4 max-w-xl text-[1.05rem] leading-relaxed ${light ? "text-on-forest/85" : "text-muted"}`}>{text}</p>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="relative z-20 mx-auto flex max-w-7xl items-center gap-6 px-4 py-5 sm:px-8">
        <Logo />
        <nav aria-label="Site" className="ml-10 hidden gap-9 text-sm md:flex">
          {NAV.map((n) => (
            <a key={n} href={anchor(n)} className="text-ink/80 decoration-gold underline-offset-8 hover:text-ink hover:underline">
              {n}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <Link href="/dashboard" className="btn-outline min-h-10 px-4 py-2 text-sm">
            Log in
          </Link>
          <Link href="/dashboard" className="btn min-h-10 px-4 py-2 text-sm">
            Get Started
          </Link>
        </div>
      </header>

      <main>
        {/* Hero: the quote itself is the hero. A paper estimate slip, priced line by line from the real engine. */}
        <section className="px-3 sm:px-6">
          <div className="relative mx-auto max-w-[88rem] overflow-hidden rounded-[1.75rem] bg-forest sm:rounded-[2.25rem]">
            <LoopVideo eager src="/media/video/hero-jewellery.mp4" className="absolute inset-0 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(95deg,rgb(20_38_28/0.92)_0%,rgb(20_38_28/0.78)_45%,rgb(20_38_28/0.35)_100%)]" />
            <div className="relative grid gap-12 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-16 lg:py-24">
              <div>
                <p className="font-serif text-lg italic text-[#E3CB9A]">Fair prices. Happy customers.</p>
                <h1 className="mt-5 font-serif text-[2.5rem] font-normal leading-[1.06] tracking-[-0.015em] text-on-forest sm:text-6xl lg:text-[4rem]">
                  Turn WhatsApp enquiries into trusted jewellery quotes in under 2&nbsp;minutes.
                </h1>
                <p className="mt-7 max-w-md text-lg leading-relaxed text-on-forest/90">
                  Full price breakup, IBJA comparison and written rate-lock terms — all in one link.
                </p>
                <div className="mt-9 flex flex-wrap gap-4">
                  <Link href="/dashboard" className="btn !bg-[#E3CB9A] px-7 py-3 !text-forest hover:!bg-white">
                    Get Started Free
                  </Link>
                  <a href="#how-it-works" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/70 px-6 py-3 font-medium text-on-forest hover:bg-white/10">
                    See how it works
                  </a>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-[24rem] lg:ml-auto" aria-hidden>
                <div className="slip relative mx-auto w-full lg:rotate-[1.8deg]">
                <div className="relative aspect-[5/3] overflow-hidden rounded-t-[8rem] bg-[#E7D5B7]">
                  <Photo name="ring-necklace-plate" alt="" sizes="384px" position="50% 62%" />
                </div>
                <div className="px-6 pb-8 pt-5">
                  <p className="font-serif text-2xl">Custom Ring Quote</p>
                  <div className="tnum mt-4 space-y-3 text-sm">
                    <div className="row" style={delay(0)}>
                      <Leader label={`Gold (${SAMPLE.weight}g)`} sub={`${formatINR(SEED_JEWELLER.rate22k)}/10g`} value={formatINR(sample.gold)} />
                    </div>
                    <div className="row" style={delay(1)}>
                      <Leader label={`Making Charges (${SAMPLE.making}%)`} value={formatINR(sample.making)} />
                    </div>
                    <div className="row" style={delay(2)}>
                      <Leader label="Stones" value={formatINR(sample.stones)} />
                    </div>
                    <div className="row" style={delay(3)}>
                      <Leader label="GST (3%)" value={formatINR(sample.gst)} />
                    </div>
                  </div>
                  <div className="row mt-4 border-t-[3px] border-double border-forest/60 pt-3" style={delay(4)}>
                    <Leader strong label={<span className="font-serif text-xl font-normal">Total Estimate</span>} value={formatINR(sample.total)} />
                  </div>
                  <p className="row mt-5 flex items-center gap-2.5 rounded-md bg-forest px-3 py-2.5 text-sm text-on-forest" style={delay(5)}>
                    <Lock size={16} className="shrink-0 text-[#E3CB9A]" />
                    Rate locked for 7 days on 25% advance
                  </p>
                </div>
                <span className="slip-edge" />
              </div>
            </div>
            </div>
          </div>

          <ul className="mx-auto mt-10 grid max-w-7xl gap-6 px-1 sm:grid-cols-3 sm:px-5">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3">
                <Icon aria-hidden size={22} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-ink" />
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Gallery: the kinds of piece customers ask about on WhatsApp. */}
        <section aria-label="Jewellery gallery" className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-8 lg:pb-28 lg:pt-28">
          <Heading title="Every kind of piece, quoted the same clear way" text="Rings, chains, bridal sets and everyday studs. Parakh prices what the customer asked for, line by line." />
          <div className="mt-10 grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[12rem] lg:grid-cols-4">
            <figure className="relative row-span-3 overflow-hidden rounded-2xl bg-[#6b1d3f]">
              <Photo name="bridal-set-velvet" alt="Temple gold bridal necklace set with pearl drops on a velvet bust" sizes="(min-width:1024px) 25vw, 50vw" position="50% 40%" />
            </figure>
            <figure className="relative row-span-2 overflow-hidden rounded-2xl bg-[#efe9dd]">
              <Photo name="ring-necklace-plate" alt="Gold ring and star pendant on a scalloped white dish" sizes="(min-width:1024px) 25vw, 50vw" position="50% 60%" />
            </figure>
            <figure className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl bg-[#2a1f1a] lg:col-span-2">
              <Photo name="traditional-closeup" alt="Close-up of an antique gold pendant set with rubies and emeralds" sizes="(min-width:1024px) 50vw, 100vw" position="50% 60%" />
            </figure>
            <figure className="relative row-span-2 overflow-hidden rounded-2xl bg-[#d9d2c6] lg:row-span-1">
              <Photo name="earrings-mirror" alt="Diamond-set gold hoop earrings resting on a small mirror" sizes="(min-width:1024px) 25vw, 50vw" position="50% 40%" />
            </figure>
            <figure className="relative row-span-1 overflow-hidden rounded-2xl bg-[#b3281f]">
              <Photo name="bridal-set-saree" alt="Gold bangles and bridal jewellery on a red banarasi saree" sizes="(min-width:1024px) 25vw, 50vw" position="30% 60%" />
            </figure>
            <figure className="relative col-span-2 row-span-1 overflow-hidden rounded-2xl bg-[#7a7468] lg:col-span-1">
              <Photo name="bracelet-pendant" alt="Gold chain, initial pendant and diamond bracelet on grey linen" sizes="(min-width:1024px) 50vw, 100vw" position="50% 50%" />
            </figure>
          </div>
        </section>

        {/* How it works: a ledger of four timed steps, with a photo beside it. */}
        <section id="how-it-works" className="scroll-mt-6 border-t border-line bg-surface/70">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div className="lg:sticky lg:top-8 lg:self-start">
                <Heading title="From WhatsApp message to a quote link in four steps" text="No spreadsheets and no calculator. You stay in charge of every number before it goes out." />
                <figure className="relative mt-8 hidden aspect-[4/5] max-w-xs overflow-hidden rounded-t-[10rem] rounded-b-2xl bg-[#efe9dd] lg:block">
                  <Photo name="necklaces-pendants" alt="Fine gold pendant necklaces in a white dish on marble" sizes="320px" position="30% 55%" />
                </figure>
              </div>
            <ol className="border-t border-ink/70">
              {STEPS.map(({ title, text, time }, i) => (
                <li key={title} className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-1 border-b border-line py-6 md:grid-cols-[3rem_11rem_1fr_4rem] md:items-baseline md:gap-x-6">
                  <span className="tnum row-span-3 font-serif text-4xl leading-none text-gold-ink md:row-span-1">{i + 1}</span>
                  <p className="font-serif text-2xl leading-tight">{title}</p>
                  <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted">{text}</p>
                  <p className="tnum text-sm font-medium text-forest md:text-right">{time}</p>
                </li>
              ))}
            </ol>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="scroll-mt-6">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
              <div className="lg:sticky lg:top-8 lg:self-start">
                <Heading title="Everything a customer needs to say yes" text="Each quote is built from your rates and your charges, and laid out so a customer can check it line by line." />
              </div>
              <ul className="border-t border-ink/70">
                {FEATURE_LIST.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex gap-4 border-b border-line py-6">
                    <Icon aria-hidden size={22} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-ink" />
                    <div>
                      <p className="font-serif text-2xl leading-tight">{title}</p>
                      <p className="mt-1.5 max-w-lg text-[0.95rem] leading-relaxed text-muted">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* For jewellers: forest band, two ledgers side by side */}
        <section id="for-jewellers" className="relative scroll-mt-6 overflow-hidden bg-forest text-on-forest">
          <LoopVideo desktopOnly src="/media/video/diamonds.mp4" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-forest/70" />
          <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
            <Heading light title="Made for shops that quote on WhatsApp every day" text="Custom orders are where trust is won or lost. Parakh gives your price the paperwork it deserves." />
            <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
              {[
                { t: "For you and your staff", items: FOR_JEWELLER },
                { t: "For your customer", items: FOR_CUSTOMER },
              ].map(({ t, items }) => (
                <div key={t}>
                  <h3 className="border-b border-[#E3CB9A]/60 pb-3 text-2xl !text-[#E3CB9A]">{t}</h3>
                  <ul className="mt-5 space-y-4">
                    {items.map((x) => (
                      <li key={x} className="flex gap-3 leading-relaxed text-on-forest/90">
                        <Diamond light />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-6">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 lg:py-28">
            <Heading title="Free while in early access" text="Use every feature at no cost while we build Parakh with jewellers. No card needed." />
            <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="slip flex flex-col p-7 sm:p-9">
                <p className="text-sm font-medium text-forest">Available now</p>
                <p className="mt-1 font-serif text-3xl">Early access</p>
                <p className="mt-4 font-serif text-7xl leading-none text-forest">₹0</p>
                <p className="mt-2 text-sm text-muted">for every quote you send</p>
                <ul className="mt-7 flex-1 space-y-3 text-[0.95rem]">
                  {PLAN_NOW.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Diamond /> {t}
                    </li>
                  ))}
                </ul>
                <Link href="/login" className="btn mt-8 w-full sm:w-auto sm:self-start sm:px-8">
                  Get Started Free
                </Link>
              </div>
              <div className="flex flex-col rounded-card border border-dashed border-ink/30 p-7 sm:p-9">
                <p className="font-serif text-3xl">Parakh Pro</p>
                <p className="mt-2 font-serif text-2xl text-ink/70">Coming soon</p>
                <p className="mt-1 text-sm text-muted">Pricing will be shared before anything is charged</p>
                <ul className="mt-6 flex-1 space-y-3 text-[0.95rem] text-ink/80">
                  {PLAN_LATER.map((t) => (
                    <li key={t} className="flex gap-3">
                      <Diamond /> {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-7 border-t border-line pt-4 text-sm text-ink/80">Early-access shops will hear about Pro first.</p>
              </div>
            </div>

            <div className="mx-auto mt-20 max-w-3xl">
              <h3 className="text-3xl">Questions jewellers ask</h3>
              <div className="mt-6 divide-y divide-line border-y border-ink/70">
                {FAQ.map(([q, a]) => (
                  <details key={q} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                      {q}
                      <ChevronDown aria-hidden size={18} className="shrink-0 text-muted transition group-open:rotate-180" />
                    </summary>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Closing call to action */}
        <section className="px-4 pb-20 sm:px-8">
          <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 overflow-hidden rounded-[1.75rem] bg-forest px-6 py-14 text-on-forest sm:flex-row sm:items-center sm:justify-between sm:px-12">
            <Photo name="traditional-closeup" alt="" sizes="1200px" className="opacity-25" position="50% 60%" />
            <div className="relative">
              <h2 className="text-3xl !text-on-forest sm:text-4xl">Send your next quote the trusted way.</h2>
              <p className="mt-2 max-w-xl text-on-forest/90">Paste a WhatsApp enquiry and see the full breakup in under 2 minutes.</p>
            </div>
            <Link href="/login" className="btn relative !bg-[#E3CB9A] px-7 py-3 !text-forest hover:!bg-white">
              Get Started Free
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <span className="font-serif text-xl text-forest">Parakh</span>
            <p className="mt-1">Fair prices. Happy customers.</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV.map((n) => (
              <a key={n} href={anchor(n)} className="hover:text-ink">
                {n}
              </a>
            ))}
            <Link href="/login" className="hover:text-ink">
              Log in
            </Link>
          </nav>
        </div>
      </footer>
      <ChatWidget />
    </div>
  );
}
