import Image from "next/image";
import { ArrowRight, Check, Clock, MessageCircle, PhoneCall, TriangleAlert } from "lucide-react";
import AssistPanel4 from "./AssistPanel4";
import AreasTabs4 from "./AreasTabs4";
import {
  faqs4,
  googleRating4,
  phoneDisplay4,
  reviews4,
  services4,
  steps4,
  telHref4,
  trustStrip4,
  vanFeatures4,
  whatsappHref4,
} from "@/lib/site-data4";

const h2 = "font-heading text-4xl md:text-5xl font-extrabold uppercase leading-[1.05] tracking-tight";

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .replace(/[^A-Z]/gi, "")
    .slice(0, 2)
    .toUpperCase();
}

export default function HomePage4() {
  return (
    <main className="bg-primary text-white">
      {/* Emergency bar */}
      <a
        href={telHref4}
        className="mt-20 flex items-center justify-center gap-3 bg-secondary px-4 py-2 font-heading text-sm font-extrabold uppercase tracking-wide text-primary"
      >
        <TriangleAlert className="h-4 w-4" aria-hidden="true" />
        Emergency? Call 24/7
        <span className="rounded-md bg-primary px-2.5 py-0.5 text-white">{phoneDisplay4}</span>
      </a>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <Image
          src="/mobile-tyre-fitting-3-1536x1024.webp"
          alt="Direct Tyre Solutions fitter changing a wheel on a driveway, the van's tyre racks open behind him"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-primary-dark/80" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-[1.15fr_1fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2.5 self-start rounded-full border border-secondary bg-secondary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider">
              <span className="h-2 w-2 rounded-full bg-whatsapp" aria-hidden="true" />
              Immediate dispatch · Fitters on call 24/7
            </span>
            <h1 className="font-heading text-5xl font-extrabold uppercase leading-[0.98] tracking-tight md:text-7xl">
              Flat tyre? Blowout?
              <span className="block text-secondary">We come to you.</span>
            </h1>
            <span className="inline-flex items-center gap-2 self-start rounded-lg bg-secondary px-4 py-2 font-heading text-lg font-extrabold uppercase text-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
              With you in 30–45 minutes
            </span>
            <p className="max-w-xl text-lg text-gray-200">
              A family business since 1996. Our own fully equipped, insured vans come to your home, work or the
              roadside, day and night.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={telHref4}
                className="flex flex-col items-center rounded-2xl bg-secondary px-5 py-3.5 text-primary shadow-[0_4px_0_#b89a00] hover:bg-secondary-hover"
              >
                <span className="flex items-center gap-2 text-xl font-extrabold">
                  <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  Call {phoneDisplay4}
                </span>
                <span className="text-sm font-semibold">Answered 24/7</span>
              </a>
              <a
                href={whatsappHref4}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center rounded-2xl bg-whatsapp px-5 py-3.5 text-whatsapp-ink hover:opacity-90"
              >
                <span className="flex items-center gap-2 text-xl font-extrabold">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </span>
                <span className="text-sm font-semibold">Send a photo and your pin</span>
              </a>
            </div>
          </div>
          <AssistPanel4 />
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Why choose us" className="border-y border-primary-light bg-primary-dark">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-6 md:grid-cols-4 md:px-8">
          {trustStrip4.map((item) => (
            <li key={item.title} className="flex flex-col">
              <span className="font-heading text-lg font-extrabold text-secondary md:text-xl">{item.title}</span>
              <span className="text-sm text-gray-300">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <h2 className={h2}>
          How can we <span className="text-secondary">help you?</span>
        </h2>
        <p className="mb-9 mt-3 max-w-2xl text-gray-300">
          Whatever your tyre emergency, our technicians are out 24/7. Choose a service, or call or WhatsApp for help
          now.
        </p>
        <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {services4.map((service) => (
            <a
              key={service.name}
              href={service.href}
              className="group flex items-center gap-4 rounded-2xl border border-primary-light bg-primary-light/60 p-6 transition-colors hover:border-secondary"
            >
              <span className="flex flex-1 flex-col gap-1">
                <span className="font-heading text-lg font-extrabold">{service.name}</span>
                <span className="text-sm text-gray-300">{service.text}</span>
              </span>
              <ArrowRight className="h-6 w-6 shrink-0 text-secondary transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      {/* Van */}
      <section className="bg-primary-dark">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl lg:aspect-[4/4.4]">
            <Image
              src="/gallery-roadside-fitting.webp"
              alt="Direct Tyre Solutions van on a forecourt, side door open with the tyre machine inside"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5">
            <h2 className={h2}>
              A tyre centre <span className="text-secondary">on wheels</span>
            </h2>
            <p className="text-gray-300">
              Each van carries the kit of a professional tyre centre, so the job is done properly wherever you are.
            </p>
            <ul className="flex flex-col gap-4">
              {vanFeatures4.map((feature) => (
                <li key={feature.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                    <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>
                    <strong className="block font-bold">{feature.title}</strong>
                    <span className="text-sm text-gray-300">{feature.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <h2 className={`${h2} mb-10`}>
          Back on the road in <span className="text-secondary">5 simple steps</span>
        </h2>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps4.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-2.5 rounded-2xl bg-primary-light/60 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-heading text-lg font-extrabold text-primary">
                {i + 1}
              </span>
              <h3 className="font-heading text-lg font-bold">{step.title}</h3>
              <p className="text-sm text-gray-300">{step.text}</p>
            </li>
          ))}
        </ol>

        {/* Motorway safety */}
        <div
          role="note"
          className="mt-16 flex flex-col gap-5 rounded-2xl bg-secondary p-7 text-primary md:flex-row md:items-center md:justify-between md:px-9"
        >
          <div className="max-w-3xl">
            <h2 className="flex items-center gap-2.5 font-heading text-2xl font-extrabold uppercase">
              <TriangleAlert className="h-6 w-6" aria-hidden="true" />
              On a motorway? Safety first
            </h2>
            <p className="mt-1.5">
              Pull onto the hard shoulder or into an emergency area and put your hazards on. Get out on the side away
              from traffic and wait behind the barrier. If you&apos;re stuck in a live lane, call 999. Then call us.
            </p>
          </div>
          <a href={telHref4} className="shrink-0 self-start rounded-full bg-primary px-6 py-3.5 font-extrabold text-white md:self-center">
            Call {phoneDisplay4}
          </a>
        </div>
      </section>

      {/* Areas */}
      <section id="areas" className="bg-primary-dark">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <h2 className={h2}>
            Where <span className="text-secondary">we cover</span>
          </h2>
          <p className="mb-8 mt-3 max-w-2xl text-gray-300">
            From our depot in Oldham, our own fitters cover four regions and the motorways between them. Choose a region
            to see the towns.
          </p>
          <AreasTabs4 />
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="bg-surface-light text-primary">
        <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <h2 className={h2}>What customers say</h2>
            <p className="font-bold">
              <span className="text-[#8a6a00]" aria-hidden="true">
                ★★★★★
              </span>{" "}
              {googleRating4.rating} from{" "}
              <a
                href="https://www.google.com/search?q=Direct+Tyre+Solutions+Ltd+Oldham+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {googleRating4.count} Google reviews
              </a>
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reviews4.map((review) => (
              <figure key={review.name} className="flex flex-col gap-3.5 rounded-2xl border border-border-color bg-surface p-6">
                <span className="tracking-widest text-[#8a6a00]" role="img" aria-label="5 out of 5 stars">
                  ★★★★★
                </span>
                <blockquote className="flex-1 text-text-main">{review.text}</blockquote>
                <figcaption className="flex items-center gap-2.5 text-sm text-text-muted">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-extrabold text-secondary">
                    {initials(review.name)}
                  </span>
                  {review.name} · Google · {review.date}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-4xl px-4 py-20 md:px-8 md:py-24">
        <h2 className={`${h2} mb-8`}>
          Quick <span className="text-secondary">answers</span>
        </h2>
        {faqs4.map((faq) => (
          <details key={faq.q} className="group border-t border-primary-light py-5 last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-bold [&::-webkit-details-marker]:hidden">
              {faq.q}
              <span className="text-2xl text-secondary transition-transform group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-3 text-gray-300">{faq.a}</p>
          </details>
        ))}
      </section>

      {/* Final CTA */}
      <section className="bg-secondary text-primary">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <h2 className={h2}>
              Stuck right now?
              <span className="block">We&apos;re on our way.</span>
            </h2>
            <p className="mt-2 text-lg font-medium">Call or WhatsApp and the nearest fitter heads to you.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={telHref4} className="rounded-full bg-primary px-6 py-4 text-lg font-extrabold text-white">
              Call {phoneDisplay4}
            </a>
            <a
              href={whatsappHref4}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-whatsapp px-6 py-4 text-lg font-extrabold text-whatsapp-ink"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
