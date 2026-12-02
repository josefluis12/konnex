import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const volunteerSignupCount = 0;
const donationSignupCount = 0;

export const metadata: Metadata = {
  title: "Participate | Konnex PH",
  description: "Find ways to take part in Konnex PH events and community projects.",
};

export default function ParticipatePage() {
  return (
    <main className="mx-auto w-[92%] max-w-7xl py-14 md:py-24">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-[#68795f] uppercase">
          Get involved
        </p>
        <h1 className="mt-4 text-[clamp(3rem,7vw,6rem)] leading-[0.98] font-semibold tracking-[-0.07em] text-stone-950">
          Find your way to participate.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-stone-700">
          Opportunities are organized by event, with the forms and next steps
          for each one listed underneath.
        </p>
      </header>

      <article className="relative isolate mt-12 overflow-hidden rounded-3xl border border-stone-200 shadow-[0_24px_80px_-48px_rgba(72,43,32,0.35)]" aria-labelledby="paskong-title">
        <Image
          src="/outreach-background-v2.webp"
          alt=""
          fill
          sizes="(min-width: 1280px) 1176px, 92vw"
          className="-z-20 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-white/30" />

        <div className="relative z-10 grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr] lg:gap-12 lg:p-12">
          <div className="flex flex-col items-start">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#68795f]">
              Upcoming event
            </p>
            <h2 id="paskong-title" className="mt-5 text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.07em]">
              <span className="text-[#a65d58]">Paskong</span>
              <br />
              <span className="text-[#68795f]">May Puso.</span>
            </h2>
            <time className="mt-6 inline-flex rounded-full border border-[#68795f]/20 bg-white/70 px-4 py-2 text-sm font-medium text-stone-700" dateTime="2026-12-19">
              December 19, 2026
            </time>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-800 sm:text-lg">
              Help Konnex PH bring food and care to 200 street families this
              Christmas. Contributions can be pledged by December 17.
            </p>
            <Link className="mt-4 inline-flex font-semibold text-stone-800 underline decoration-[#a65d58]/50 underline-offset-4 hover:text-[#a65d58]" href="/paskong-may-puso">
              View event details
            </Link>
          </div>

          <div className="self-center rounded-3xl border border-white/70 bg-[#fffaf2]/85 p-5 backdrop-blur-[2px] sm:p-7">
            <h3 className="text-lg font-semibold tracking-tight text-stone-950">Ways to participate in this event</h3>
            <ol className="mt-4 space-y-3">
              <li className="rounded-2xl border border-stone-200 bg-white/80 p-5">
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="pt-0.5 text-sm font-semibold tabular-nums text-[#68795f]">01</span>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <h4 className="font-semibold text-stone-900">Volunteer Work</h4>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      Help prepare and support the Christmas outreach.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#e5eee2] px-3 py-1 text-xs font-semibold text-[#536a4d]">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#68795f]" />
                        Open
                      </span>
                      <span className="text-sm font-medium text-stone-600">
                        {volunteerSignupCount} signed up
                      </span>
                    </div>
                    <Link
                      className="mt-4 inline-flex items-center gap-2 self-end rounded-full bg-[#a65d58] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8e4c47] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a65d58]"
                      href="/paskong-may-puso/volunteer"
                    >
                      View volunteer form <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </li>
              <li className="rounded-2xl border border-stone-200 bg-white/80 p-5">
                <div className="flex items-start gap-4">
                  <span aria-hidden="true" className="pt-0.5 text-sm font-semibold tabular-nums text-[#68795f]">02</span>
                  <div className="flex min-w-0 flex-1 flex-col items-start">
                    <h4 className="font-semibold text-stone-900">Donation Through Cash And Goods</h4>
                    <p className="mt-1 text-sm leading-relaxed text-stone-600">
                      Pledge a cash contribution or supplies for the outreach.
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[#e5eee2] px-3 py-1 text-xs font-semibold text-[#536a4d]">
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-[#68795f]" />
                        Open
                      </span>
                      <span className="text-sm font-medium text-stone-600">
                        {donationSignupCount} signed up
                      </span>
                    </div>
                    <Link
                      className="mt-4 inline-flex items-center gap-2 self-end rounded-full bg-[#a65d58] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#8e4c47] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a65d58]"
                      href="/paskong-may-puso/donation"
                    >
                      View donation form <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </article>
    </main>
  );
}
