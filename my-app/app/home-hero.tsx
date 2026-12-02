import Image from "next/image";
import { SmoothScrollLink } from "./smooth-scroll-link";

export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate grid min-h-[calc(100svh-7rem)] items-end overflow-hidden bg-neutral-950 text-white sm:min-h-[calc(100svh-5rem)] md:items-center"
    >
      <Image
        src="/konnex-hero.webp"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[68%_center] md:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/75 to-transparent md:bg-linear-to-r md:from-black/95 md:via-black/55"
      />
      <div className="mx-auto w-[92%] max-w-7xl py-12 md:py-20">
        <p className="mb-5 text-sm font-semibold tracking-[0.18em] uppercase">Konnex PH</p>
        <h1 id="hero-heading" className="max-w-[14ch] text-[clamp(2.75rem,6vw,6rem)] leading-[0.99] font-semibold tracking-[-0.06em]">
          Turning connections into something bigger.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-neutral-200 md:text-lg">
          Philippine creative and community group built on three ideas: create,
          connect, collaborate.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SmoothScrollLink href="#happening" className="rounded-full bg-white px-6 py-3 font-semibold text-neutral-950 hover:bg-neutral-200">
            See what’s happening
          </SmoothScrollLink>
        </div>
      </div>
    </section>
  );
}
