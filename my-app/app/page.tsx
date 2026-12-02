import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "./home-hero";
import { OutreachCountdown } from "./outreach-countdown";

export default function Home() {
  return (
    <main id="home">
      <HomeHero />
      <section
        id="happening"
        aria-labelledby="happening-title"
        className="relative isolate overflow-hidden bg-white"
      >
        <Image
          src="/outreach-background-v2.webp"
          alt=""
          fill
          sizes="100vw"
          className="z-0 object-cover object-right md:object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-white/70 md:hidden"
        />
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
            <h2
              id="happening-title"
              className="mt-5 text-[clamp(3.5rem,7vw,6.5rem)] leading-[0.96] font-semibold tracking-[-0.07em]"
            >
              <span className="text-[#a65d58]">Paskong</span>
              <br />
              <span className="text-[#68795f]">May Puso.</span>
            </h2>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-stone-800">
              Together, we can bring food, care, and a little joy to street
              families and children this Christmas. Every contribution helps us
              reach our goal.
            </p>
            <Link
              href="/paskong-may-puso"
              className="mt-8 inline-flex rounded-full bg-stone-950 px-6 py-3 font-semibold text-white hover:bg-stone-700"
            >
              Support the outreach
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
