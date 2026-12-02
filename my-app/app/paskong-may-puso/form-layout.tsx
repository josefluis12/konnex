import type { ReactNode } from "react";
import Link from "next/link";

type ParticipationFormLayoutProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export const formControlClassName = "mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-stone-950 focus:ring-2 focus:ring-stone-950/15";

export function ParticipationFormLayout({ title, description, children }: ParticipationFormLayoutProps) {
  return (
    <main className="mx-auto w-[92%] max-w-3xl py-12 sm:py-16">
      <Link className="inline-flex items-center gap-2 font-medium text-stone-700 transition-colors hover:text-stone-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-950" href="/paskong-may-puso">
        <span aria-hidden="true">←</span> Back to Paskong May Puso
      </Link>

      <section className="mt-8 border-y border-stone-200 py-8 sm:py-10" aria-labelledby="form-title">
        <div className="border-b border-stone-200 pb-7 sm:pb-9">
          <p className="text-xs font-bold tracking-[0.16em] text-stone-500 uppercase">
            Paskong May Puso · December 19, 2026
          </p>
          <h1 id="form-title" className="mt-3 text-4xl leading-tight font-semibold tracking-[-0.06em] text-stone-950 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 max-w-xl leading-relaxed text-stone-600">{description}</p>
        </div>

        <div className="pt-7 sm:pt-9">
          {children}
        </div>
      </section>
      <p className="mt-6 text-sm leading-relaxed text-stone-500">
        Form preview. Submissions are not connected yet.
      </p>
    </main>
  );
}
