import type { Metadata } from "next";

export const metadata: Metadata = { title: "About Konnex PH" };

const eyebrow = "text-sm font-semibold tracking-wide text-stone-900";
const section = "grid gap-8 border-b border-stone-200 py-14 md:grid-cols-2 md:gap-16 md:py-24";
const heading = "mt-3 text-4xl leading-tight font-semibold tracking-tight lg:text-6xl";
const details = "space-y-3 text-base leading-relaxed text-stone-700 lg:text-lg";
const subheading = "text-xl font-semibold text-stone-900";

export default function AboutPage() {
  return (
    <main className="mx-auto w-[92%] max-w-7xl">
      <section id="about" className={section}>
        <div>
          <p className={eyebrow}>About Konnex PH</p>
          <h1 className={heading}>Create, connect, collaborate.</h1>
        </div>
        <div className={details}>
          <p>We’re a Philippine creative and community group based in Antipolo City. We bring people together to create, connect, and collaborate.</p>
          <h2 className={subheading}>What we do</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Events and live experiences</li>
            <li>Video and creative production</li>
            <li>Food drives and community relief</li>
            <li>Partnerships with creators and organizations</li>
          </ul>
        </div>
      </section>
      <footer id="contact" className="flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div><h2 className={subheading}>Contact Konnex PH</h2><p>Antipolo City, Philippines</p></div>
        <a className="font-medium underline underline-offset-4" href="tel:+639271519668">0927 151 9668</a>
      </footer>
    </main>
  );
}
