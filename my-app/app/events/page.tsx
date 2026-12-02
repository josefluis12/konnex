import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Events | Konnex PH",
  description: "Browse upcoming events and community experiences from Konnex PH.",
};

export default function EventsPage() {
  return (
    <main className="mx-auto w-[92%] max-w-7xl py-14 md:py-24">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-[#68795f] uppercase">
          Konnex PH
        </p>
        <h1 className="mt-4 text-[clamp(3.25rem,7vw,6rem)] leading-[0.98] font-semibold tracking-[-0.07em] text-stone-950">
          Events and experiences.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
          Browse the gatherings and community events bringing people together.
        </p>
      </header>

      <section className="mt-14" aria-labelledby="upcoming-events-title">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 id="upcoming-events-title" className="text-2xl font-semibold tracking-tight text-stone-950">
            Upcoming events
          </h2>
          <span className="rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-600">
            1 event
          </span>
        </div>

        <article className="relative isolate overflow-hidden rounded-3xl border border-stone-200 bg-[#fffaf2] shadow-[0_24px_80px_-48px_rgba(72,43,32,0.28)] lg:aspect-[3/1]">
          <Image
            src="/events-card-background.png"
            alt=""
            fill
            sizes="(min-width: 1280px) 1176px, 92vw"
            className="z-0 object-cover object-[center_30%]"
          />
          <div aria-hidden="true" className="absolute inset-0 z-10 bg-white/25" />
          <div className="relative z-20 grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_0.9fr] md:items-center md:gap-10 md:p-10 lg:p-12">
            <div>
              <p className="text-sm font-semibold tracking-[0.16em] text-stone-600 uppercase">
                Konnex Christmas outreach
              </p>
              <h3 className="mt-5 text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.07em]">
                <span className="text-[#a65d58]">Paskong</span>
                <br />
                <span className="text-[#68795f]">May Puso.</span>
              </h3>
            </div>
            <div className="rounded-3xl border border-white/70 bg-[#fffaf2]/75 p-5 backdrop-blur-[2px] sm:p-7">
              <p className="max-w-xl leading-relaxed text-stone-700">
                Help bring food and care to 200 street families this Christmas.
              </p>
              <p className="mt-5 text-sm font-medium text-stone-600">
                <time dateTime="2026-12-19">December 19, 2026</time>
                <span aria-hidden="true"> · </span>
                Antipolo City
              </p>
              <Link
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-stone-900 px-5 py-3 font-semibold text-white transition-colors hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-4"
                href="/paskong-may-puso"
              >
                View event details <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
