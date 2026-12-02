"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const updates = [
  {
    image: "/campaign-update-sorting.png",
    imageAlt: "Volunteers sorting donated groceries on a community hall table",
    category: "Gathering essentials",
    title: "Donations are coming together",
    description:
      "Pantry staples, snacks, and everyday goods are being collected for this year’s grocery packs.",
  },
  {
    image: "/campaign-update-packing.png",
    imageAlt: "Volunteers placing food staples into grocery bags",
    category: "Packing the goods",
    title: "Each pack starts with care",
    description:
      "Volunteers bring the contributions together, one practical grocery pack at a time.",
  },
  {
    image: "/campaign-update-ready.png",
    imageAlt: "Prepared grocery packs lined up for a community outreach",
    category: "Getting ready to share",
    title: "A little help, packed with heart",
    description:
      "Every bag represents a community effort to help make Christmas brighter for a family.",
  },
];

export function UpdatesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track || track.clientWidth === 0) return;

    const nextIndex = Math.round(track.scrollLeft / track.clientWidth);
    setActiveIndex(Math.min(updates.length - 1, Math.max(0, nextIndex)));
  }

  return (
    <div className="mt-9">
      <div
        ref={trackRef}
        role="region"
        aria-label="Paskong May Puso campaign updates"
        aria-roledescription="carousel"
        aria-live="polite"
        onScroll={handleScroll}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950 [&::-webkit-scrollbar]:hidden"
      >
        {updates.map((update, index) => (
          <article
            key={update.title}
            aria-label={`${index + 1} of ${updates.length}`}
            aria-roledescription="slide"
            className="grid w-full shrink-0 snap-start items-center gap-6 sm:grid-cols-[0.9fr_1.1fr] sm:gap-10 md:gap-16"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-stone-100">
              <Image
                src={update.image}
                alt={update.imageAlt}
                fill
                sizes="(min-width: 640px) 40vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="py-2 sm:py-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-stone-500 uppercase">
                {update.category}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950 md:text-3xl">
                {update.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 lg:text-lg">
                {update.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-medium tabular-nums text-stone-600" aria-live="polite">
          {activeIndex + 1} <span aria-hidden="true">/</span> {updates.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous campaign update"
            onClick={() => goToSlide(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            className="grid size-11 place-items-center rounded-full border border-stone-300 text-xl text-stone-950 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next campaign update"
            onClick={() => goToSlide(Math.min(updates.length - 1, activeIndex + 1))}
            disabled={activeIndex === updates.length - 1}
            className="grid size-11 place-items-center rounded-full border border-stone-300 text-xl text-stone-950 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
