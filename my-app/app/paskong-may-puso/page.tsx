import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { OutreachCountdown } from "../outreach-countdown";
import { UpdatesCarousel } from "./updates-carousel";
import { AllPledgesModal } from "./all-pledges-modal";

export const metadata: Metadata = { title: "Paskong May Puso | Konnex PH" };

const eyebrow = "text-sm font-semibold tracking-wide text-stone-900";
const heading = "mt-3 text-4xl leading-tight font-semibold tracking-tight lg:text-6xl";
const details = "space-y-3 text-base leading-relaxed text-stone-700 lg:text-lg";
const pledgePreview = [
  { id: "grocery-pack", initial: "G", item: "Grocery pack pledge" },
  { id: "snacks-drinks", initial: "S", item: "Snacks and drinks" },
  { id: "volunteer-support", initial: "V", item: "Volunteer support" },
  { id: "packing-materials", initial: "P", item: "Packing materials" },
  { id: "grocery-supplies", initial: "G", item: "Grocery supplies" },
  { id: "extra-snacks", initial: "S", item: "Snacks and drinks" },
];

export default function PaskongMayPusoPage() {
  return (
    <main>
      <section
        id="paskong-may-puso"
        aria-labelledby="campaign-title"
        className="relative isolate overflow-hidden bg-[#fff8ec]"
      >
        <Image
          src="/paskong-may-puso-hero.png"
          alt=""
          fill
          sizes="100vw"
          className="z-0 object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 z-10 bg-white/70 md:hidden" />
        <div className="relative z-20 mx-auto grid w-[92%] max-w-7xl items-center gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24 lg:py-28">
          <div className="relative isolate order-2 max-w-xl overflow-hidden rounded-[2rem] border border-white/60 bg-[#fff8ec]/70 p-7 text-stone-900 shadow-[0_24px_80px_-40px_rgba(76,58,48,0.28)] backdrop-blur-[2px] sm:p-9 md:order-1 lg:p-12">
            <div className="relative z-10">
              <p className="text-sm font-semibold tracking-[0.16em] uppercase text-[#68795f]">
                Our goal
              </p>
              <p className="mt-3 text-[clamp(6rem,12vw,9rem)] leading-none font-semibold tracking-[-0.09em] text-[#a65d58]">
                200
              </p>
              <p className="mt-2 max-w-xs text-xl leading-snug font-medium text-stone-700 sm:text-2xl">
                families to share a brighter Christmas with
              </p>
              <div className="mt-9 border-t border-[#8c7468]/25 pt-6">
                <p className="text-sm font-medium text-stone-600">
                  Until outreach day · <time dateTime="2026-12-19">December 19, 2026</time>
                </p>
                <OutreachCountdown />
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <p className="text-sm font-semibold tracking-[0.16em] uppercase text-stone-600">
              Konnex Christmas outreach
            </p>
            <h1
              id="campaign-title"
              className="mt-5 text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.07em]"
            >
              <span className="text-[#a65d58]">Paskong</span>
              <br />
              <span className="text-[#68795f]">May Puso.</span>
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone-800">
              Help Konnex PH put food on the table for 200 street families this
              Christmas. Pledge a grocery pack, a snack, or what you can share.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link className="rounded-full bg-[#68795f] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#536a4d]" href="/participate#paskong-title">
                Make a pledge
              </Link>
              <Link className="rounded-full border border-stone-400/70 bg-white/65 px-6 py-3 font-semibold text-stone-800 hover:bg-white" href="#mission-title">
                Our mission
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto w-[92%] max-w-7xl py-12 md:py-16">
      <section aria-labelledby="mission-title" className="grid gap-8 border-b border-stone-200 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-20">
        <div>
          <p className={eyebrow}>Our mission</p>
          <h2 id="mission-title" className={heading}>A little more joy around the table.</h2>
        </div>
        <div className={details}>
          <p>
            We believe everyone deserves to feel remembered, included, and cared
            for during the holidays. Paskong May Puso is our way of turning that
            belief into something practical: bringing food and community support
            to 200 street families this Christmas.
          </p>
          <p>
            Every grocery pack, snack, and contribution becomes part of one
            shared effort to help put food on the table. By showing up together,
            we hope to make the season a little warmer and remind each family
            that their community cares.
          </p>
        </div>
      </section>

      <section aria-labelledby="updates-title" className="border-b border-stone-200 py-12 md:py-20">
        <div className="max-w-3xl">
          <p className={eyebrow}>Campaign updates</p>
          <h2 id="updates-title" className={heading}>A closer look at the giving in action.</h2>
          <p className={`${details} mt-5`}>
            Follow the little moments that bring Paskong May Puso together—from
            gathering essentials to preparing grocery packs for families.
          </p>
        </div>

        <UpdatesCarousel />
      </section>

      <section aria-labelledby="community-title" className="grid gap-8 border-b border-stone-200 py-10 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-16 md:py-16">
        <div className="max-w-2xl">
          <p className={eyebrow}>Community pledges</p>
          <h2 id="community-title" className={heading}>Every pledge brings us closer.</h2>
          <p className={`${details} mt-5`}>
            Follow the pledges coming in from the community. Every grocery pack,
            snack, and helping hand moves the campaign toward its goal.
          </p>
          <Link className="mt-6 inline-flex rounded-full bg-[#68795f] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#536a4d]" href="/participate#paskong-title">
            Make a pledge
          </Link>
        </div>
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-[0_24px_80px_-48px_rgba(0,0,0,0.22)] sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="relative size-28 shrink-0" role="img" aria-label="63 percent of the 200 pledge goal">
              <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" stroke="#e7e5e4" strokeWidth="9" />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#68795f"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray="264"
                  strokeDashoffset="98"
                />
              </svg>
              <span className="absolute inset-0 grid place-items-center text-2xl font-semibold tabular-nums text-stone-950">63%</span>
            </div>
            <div>
              <p className="text-3xl leading-tight font-semibold tracking-tight text-stone-950 sm:text-4xl">126 pledges created</p>
              <p className="mt-1 text-lg text-stone-500">of 200 pledge goal</p>
            </div>
          </div>

          <div className="mt-7 border-t border-stone-200 pt-6">
            <h3 className="text-lg font-semibold text-stone-950">Recent pledges</h3>
            <ul className="mt-4 divide-y divide-stone-100">
              {pledgePreview.slice(0, 3).map((pledge) => (
                <li key={pledge.id} className="flex items-center gap-4 py-4 first:pt-0">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-stone-100 text-sm font-semibold text-stone-800">{pledge.initial}</span>
                  <div className="min-w-0">
                    <p className="font-semibold text-stone-900">Community member</p>
                    <p className="mt-0.5 text-sm text-stone-500">{pledge.item} <span aria-hidden="true">·</span> Recently</p>
                  </div>
                </li>
              ))}
            </ul>
            <AllPledgesModal pledges={pledgePreview} />
          </div>
        </div>

        <div className="col-span-full border-t border-stone-200 pt-10 md:pt-12">
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3 sm:gap-5">
            <div>
              <p className="text-[clamp(3.5rem,7vw,6rem)] leading-none font-semibold tracking-[-0.07em] text-stone-950">48</p>
              <p className="mt-3 text-base font-medium text-stone-600 sm:text-lg">volunteers</p>
            </div>
            <div>
              <p className="text-[clamp(3.5rem,7vw,6rem)] leading-none font-semibold tracking-[-0.07em] text-stone-950">₱12,600</p>
              <p className="mt-3 text-base font-medium text-stone-600 sm:text-lg">cash raised</p>
            </div>
            <div>
              <p className="text-[clamp(3.5rem,7vw,6rem)] leading-none font-semibold tracking-[-0.07em] text-stone-950">+35</p>
              <p className="mt-3 text-base font-medium text-stone-600 sm:text-lg">additional families to be helped</p>
            </div>
          </div>
        </div>
      </section>

      </div>
      <p className="mx-auto w-[92%] max-w-7xl border-t border-stone-200 py-6 text-xs leading-relaxed text-stone-500">
        Preview note: the pledge total, pledge goal, recent pledge entries,
        volunteer count, cash raised, and additional-family figure shown above
        are placeholders and do not represent verified activity.
        The campaign update photos and captions are also preview content until
        real updates are available.
      </p>
    </main>
  );
}
