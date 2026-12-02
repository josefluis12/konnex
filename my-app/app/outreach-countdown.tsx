"use client";

import { useEffect, useState } from "react";

const outreachDate = Date.parse("2026-12-19T00:00:00+08:00");

function secondsUntilOutreach() {
  return Math.max(0, Math.floor((outreachDate - Date.now()) / 1000));
}

export function OutreachCountdown() {
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemainingSeconds(secondsUntilOutreach());
    const initialUpdate = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);

    return () => {
      window.clearTimeout(initialUpdate);
      window.clearInterval(interval);
    };
  }, []);

  const time = remainingSeconds ?? 0;
  const units = [
    { label: "Days", value: Math.floor(time / 86400) },
    { label: "Hours", value: Math.floor((time % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((time % 3600) / 60) },
    { label: "Seconds", value: time % 60 },
  ];

  return (
    <dl className="mt-5 grid grid-cols-4 gap-2 sm:gap-4" aria-label="Time until outreach day">
      {units.map(({ label, value }) => (
        <div key={label} className="flex flex-col">
          <dt className="order-2 mt-1 text-xs font-medium text-stone-600 sm:text-sm">{label}</dt>
          <dd className="order-1 text-3xl font-semibold tabular-nums text-stone-900 sm:text-4xl">
            {remainingSeconds === null ? "–" : String(value).padStart(2, "0")}
          </dd>
        </div>
      ))}
    </dl>
  );
}
