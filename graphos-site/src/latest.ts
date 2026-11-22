import { useEffect, useState } from "react";

// graphos's latest release, read from GitHub in the browser, so a new release shows on the page without a change here and
// without rebuilding it. Nothing in the built HTML names a version: until GitHub answers (and when it does not), the page says
// "the latest release" and links to it. The answer is kept for an hour (GitHub allows 60 unauthenticated requests an hour per
// address); an older one is shown at once and read again.

const API = "https://api.github.com/repos/pomentum/graphos/releases/latest";
const KEY = "graphos-latest-release";
const TTL = 60 * 60 * 1000;
const SHAPE = /^v?(\d+\.\d+\.\d+(?:[-+][\w.-]+)?)$/;

function cached(): { v: string; at: number } | null {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return c && typeof c.v === "string" && SHAPE.test(c.v) && typeof c.at === "number" ? c : null;
  } catch {
    return null;
  }
}

let pending: Promise<string | null> | null = null;
function fetchLatest(): Promise<string | null> {
  pending ??= fetch(API, { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : null))
    .then((j) => {
      const m = typeof j?.tag_name === "string" ? SHAPE.exec(j.tag_name) : null;
      if (!m) return null;
      try {
        localStorage.setItem(KEY, JSON.stringify({ v: m[1], at: Date.now() }));
      } catch {
        /* storage blocked: the answer lasts for this visit */
      }
      return m[1];
    })
    .catch(() => null);
  return pending;
}

export function useLatestVersion(): string | null {
  const [v, setV] = useState<string | null>(() => cached()?.v ?? null);
  useEffect(() => {
    const c = cached();
    if (c && Date.now() - c.at < TTL) return;
    let live = true;
    fetchLatest().then((latest) => {
      if (live && latest) setV(latest);
    });
    return () => {
      live = false;
    };
  }, []);
  return v;
}
