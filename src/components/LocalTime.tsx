"use client";

import { useEffect, useState } from "react";

// The clock only exists in the browser. The server renders the city alone
// in a fixed-width slot so nothing shifts when the time appears.
export function LocalTime({ city, timeZone }: { city: string; timeZone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000); // minutes only, so no need to tick every second
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <p className="min-w-[16ch] text-right text-ui-sm text-fg-muted tabular-nums">
      {city}
      {time && <span>, {time}</span>}
    </p>
  );
}
