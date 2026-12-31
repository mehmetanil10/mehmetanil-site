"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { startsAt, endsAt } from "@/lib/new-year";

const GreetingCard = dynamic(() => import("./new-year-card"), { ssr: false });

// Show this edition once, independently of dismissals of the previous card.
const cardKey = "mehmetanil-new-year-2027-izmir-v2";

function readCardState() {
  try {
    return localStorage.getItem(cardKey);
  } catch {
    return null;
  }
}

function rememberCard(state: "shown" | "dismissed") {
  try {
    localStorage.setItem(cardKey, state);
  } catch {
    // The dialog still closes when browser storage is disabled.
  }
}

export function NewYearGreeting() {
  const [active, setActive] = useState(false);
  const shownHere = useRef(false);

  useEffect(() => {
    if (Date.now() >= endsAt || readCardState()) return;

    let timer: number;
    function syncGreeting() {
      window.clearTimeout(timer);
      const now = Date.now();
      const state = readCardState();
      const eligible = now < endsAt && (!state || (shownHere.current && state === "shown"));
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

  if (!active) return null;

  return (
    <GreetingCard
      onShow={() => {
        shownHere.current = true;
        rememberCard("shown");
      }}
      onDismiss={() => rememberCard("dismissed")}
    />
  );
}
