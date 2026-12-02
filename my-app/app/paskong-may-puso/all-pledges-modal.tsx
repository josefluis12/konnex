"use client";

import { useRef } from "react";

type PledgePreview = {
  id: string;
  initial: string;
  item: string;
};

export function AllPledgesModal({
  pledges,
}: {
  pledges: PledgePreview[];
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="mt-4 flex w-full items-center justify-center rounded-full border border-stone-300 px-5 py-3 font-semibold text-stone-900 transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
      >
        See all pledges
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="all-pledges-title"
        className="m-auto max-h-[85vh] w-[min(92vw,40rem)] overflow-y-auto rounded-3xl border border-stone-200 bg-white p-6 text-stone-950 shadow-2xl backdrop:bg-black/50 sm:p-8"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-stone-500 uppercase">
              Community pledges
            </p>
            <h2 id="all-pledges-title" className="mt-2 text-2xl font-semibold tracking-tight">
              All pledges
            </h2>
          </div>
          <form method="dialog">
            <button
              type="submit"
              aria-label="Close all pledges dialog"
              className="grid size-10 place-items-center rounded-full border border-stone-300 text-xl text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-950"
            >
              <span aria-hidden="true">×</span>
            </button>
          </form>
        </div>
        <ul className="mt-5 divide-y divide-stone-100">
          {pledges.map((pledge) => (
            <li key={pledge.id} className="flex items-center gap-4 py-4 first:pt-0">
              <span
                aria-hidden="true"
                className="grid size-11 shrink-0 place-items-center rounded-full bg-stone-100 text-sm font-semibold text-stone-800"
              >
                {pledge.initial}
              </span>
              <div className="min-w-0">
                <p className="font-semibold text-stone-900">Community member</p>
                <p className="mt-0.5 text-sm text-stone-500">
                  {pledge.item} <span aria-hidden="true">·</span> Recently
                </p>
              </div>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
