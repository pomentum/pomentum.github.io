import { createContext, useContext } from "react";

export type View = "iso" | "flat";
const KEY = "harax-use-cases-view";

export function loadView(): View {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "flat" || saved === "iso") return saved;
  } catch {
    /* nothing kept: choose below */
  }
  // the flat drawing is readable at every width; the 3D one stays a click away
  return "flat";
}
export function saveView(v: View) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* not kept */
  }
}

export const ViewContext = createContext<{ view: View; setView: (v: View) => void }>({ view: "iso", setView: () => undefined });
export const useView = () => useContext(ViewContext);
