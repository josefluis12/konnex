"use client";

import Image from "next/image";
import Link from "next/link";

function startIntro(header: HTMLElement | null) {
  if (!header || header.dataset.intro) return;

  header.dataset.intro = window.location.pathname === "/" ? "playing" : "idle";
}

export function SiteHeader() {
  return (
    <header ref={startIntro} className="site-header relative z-10 h-28 border-b border-stone-200 bg-white sm:h-20">
      <nav className="flex h-full items-end justify-center px-[var(--nav-inset)] sm:items-center" aria-label="Main navigation">
        <Link href="/" className="brand-link absolute top-[var(--brand-top)] left-[var(--nav-inset)] w-[var(--nav-logo-width)] [transform:translateY(-50%)] focus-visible:outline-2 focus-visible:outline-offset-4" aria-label="Konnex home">
          <Image src="/konnex.svg" alt="" width={1306} height={508} preload />
        </Link>
        <div className="nav-links flex w-full justify-between text-sm font-semibold sm:w-auto sm:gap-10">
          <Link className="py-3 hover:text-stone-500" href="/">Home</Link>
          <Link className="py-3 hover:text-stone-500" href="/about">About us</Link>
          <Link className="py-3 hover:text-stone-500" href="/events">Events</Link>
          <Link className="py-3 hover:text-stone-500" href="/about#contact">Contact</Link>
        </div>
        <Link className="nav-pledge absolute top-3.5 right-[var(--nav-inset)] rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white hover:bg-stone-700 sm:top-auto" href="/participate">Participate</Link>
      </nav>
      <p className="intro-tagline pointer-events-none absolute hidden w-full text-center text-lg font-medium tracking-tight">Create Content and Collaborate</p>
    </header>
  );
}
