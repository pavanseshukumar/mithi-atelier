/**
 * Review mode for comparing design options. Opening any page with ?review=1 turns it on for the
 * rest of the visit (this browser tab), across pages; ?review=0 or "Exit review" turns it off.
 * Visitors who never use the link never see it.
 */
const KEY = "mithi-review";

export function reviewMode(): boolean {
  if (typeof window === "undefined") return false;
  const q = new URLSearchParams(window.location.search).get("review");
  try {
    if (q === "1") sessionStorage.setItem(KEY, "1");
    if (q === "0") sessionStorage.removeItem(KEY);
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return q === "1";
  }
}

export function exitReview() {
  try {
    sessionStorage.removeItem(KEY);
    Object.keys(sessionStorage)
      .filter((k) => k.startsWith(`${KEY}:`))
      .forEach((k) => sessionStorage.removeItem(k));
  } catch {}
  const url = new URL(window.location.href);
  url.searchParams.delete("review");
  window.location.replace(url);
}

/** The option last chosen for a group during this visit. */
export function rememberedChoice(group: string): string | null {
  try {
    return sessionStorage.getItem(`${KEY}:${group}`);
  } catch {
    return null;
  }
}

export function rememberChoice(group: string, id: string) {
  try {
    sessionStorage.setItem(`${KEY}:${group}`, id);
  } catch {}
}
