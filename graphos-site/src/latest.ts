import { useEffect, useState } from "react";

// graphos's latest release, read from GitHub in the browser, so a new release shows on the page without a change here and
// without rebuilding it. Nothing in the built HTML names a version: until GitHub answers (and when it does not), the page says
// "the latest release" and links to it. Each time the page opens it asks GitHub again, once for every part of the page
// (GitHub allows 60 unauthenticated requests an hour per address; moving within the page makes no new request), and shows
// the answer it kept from an earlier visit only until then: a kept answer may name a release that is no longer the latest.

const API = "https://api.github.com/repos/pomentum/graphos/releases/latest";
const KEY = "graphos-latest-release";
const SHAPE = /^v?(\d+\.\d+\.\d+(?:[-+][\w.-]+)?)$/;

function kept(): { v: string; at: number } | null {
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
  const [v, setV] = useState<string | null>(() => kept()?.v ?? null);
  useEffect(() => {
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
