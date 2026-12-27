"use client";

import { useSyncExternalStore } from "react";

const read = () => new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit" }).format(new Date());
const tick = (cb: () => void) => { const t = setInterval(cb, 5000); return () => clearInterval(t); };

/** Current time in Lagos, so people abroad know when they are writing. */
export default function LagosTime() {
  const t = useSyncExternalStore(tick, read, () => "");
  return <span suppressHydrationWarning>{t ? `${t} in Lagos` : "Lagos, Nigeria"}</span>;
}
