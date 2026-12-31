// One shared 48-hour window for the popup and the share link (Istanbul time).
export const startsAt = Date.parse("2026-12-31T17:45:00+03:00");
export const endsAt = startsAt + 48 * 60 * 60 * 1000;
