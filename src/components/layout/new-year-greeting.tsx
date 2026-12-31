"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { startsAt, endsAt } from "@/lib/new-year";

const GreetingCard = dynamic(() => import("./new-year-card"), { ssr: false });

const dismissalKey = "mehmetanil-new-year-2027-dismissed";

function wasDismissed() {
  try {
    return localStorage.getItem(dismissalKey) === "1";
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(dismissalKey, "1");
  } catch {
    // The dialog still closes when browser storage is disabled.
  }
}

export function NewYearGreeting() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (Date.now() >= endsAt || wasDismissed()) return;

    let timer: number;
    function syncGreeting() {
      window.clearTimeout(timer);
      const now = Date.now();
      const eligible = now < endsAt && !wasDismissed();
      setActive(eligible && now >= startsAt);
      if (eligible) {
        const nextChange = now < startsAt ? startsAt : endsAt;
        timer = window.setTimeout(syncGreeting, Math.min(nextChange - now, 2_147_483_647));
      }
    }

    syncGreeting();
    window.addEventListener("storage", syncGreeting);
    window.addEventListener("pageshow", syncGreeting);
    document.addEventListener("visibilitychange", syncGreeting);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", syncGreeting);
      window.removeEventListener("pageshow", syncGreeting);
      document.removeEventListener("visibilitychange", syncGreeting);
    };
  }, []);

  return active ? <GreetingCard onDismiss={rememberDismissal} /> : null;
}
