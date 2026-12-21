import type { DFlow, DNode } from "../types";

// The parts every harax diagram shares, so they read alike: people on the left, the gateway (the operator's own, LiteLLM as the reference, with
// harax's guardrails) beside them, one person's harax at the top right (the door agent and the guest on a network with no way
// out), the manager and the engine proxy under it, and what lies outside on the right. Canvas 960 × 520.

/** A person or thing on the left: one of three rows. */
export const caller = (id: string, icon: DNode["icon"], label: string, n: 0 | 1 | 2, sub?: string): DNode => ({
  id,
  kind: "icon",
  icon,
  x: 22,
  y: 40 + n * 150,
  w: 140,
  h: 90,
  label,
  sub,
});

/** Something on the right, outside the harax: one of three rows. */
export const outside = (id: string, icon: DNode["icon"], label: string, n: 0 | 1 | 2, sub?: string): DNode => ({
  id,
  kind: "icon",
  icon,
  side: "left",
  x: 800,
  y: 40 + n * 150,
  w: 140,
  h: 90,
  label,
  sub,
});

/** The operator's own gateway (LiteLLM is the reference), with harax's guardrails. */
export const gateway = (sub = "e.g. LiteLLM"): DNode => ({ id: "gateway", kind: "panel", x: 210, y: 30, w: 180, h: 320, label: "your gateway", sub, tone: "protected" });

/** The identity guard, a guardrail inside the gateway. */
export const guard = (): DNode => ({ id: "guard", kind: "pill", x: 222, y: 124, w: 156, h: 26, label: "identity guard" });

/** One person's harax: the network the door agent and the guest share. */
export const harax = (label = "a harax", sub = "no way out"): DNode => ({ id: "harax", kind: "panel", x: 430, y: 30, w: 360, h: 220, label, sub, tone: "open" });

export const door = (sub = "holds the key"): DNode => ({ id: "door", kind: "panel", x: 446, y: 134, w: 150, h: 92, label: "door agent", sub, tone: "engine" });

export const guest = (sub = "the agent"): DNode => ({ id: "guest", kind: "panel", x: 626, y: 134, w: 150, h: 92, label: "guest", sub, tone: "neutral" });

export const manager = (sub = "one harax per person"): DNode => ({ id: "manager", kind: "panel", x: 430, y: 290, w: 170, h: 90, label: "manager", sub, tone: "engine" });

export const proxy = (sub = "default deny"): DNode => ({ id: "proxy", kind: "panel", x: 620, y: 290, w: 170, h: 90, label: "engine proxy", sub, tone: "engine" });

export const docker = (): DNode => ({ id: "docker", kind: "hbar", x: 430, y: 410, w: 360, h: 28, label: "Docker engine" });

/** The left edge of the gateway, at the height of caller n. */
export const intoGateway = (n: 0 | 1 | 2): [number, number][] => {
  const y = 85 + n * 150;
  return n === 0 ? [[164, y], [208, y]] : [[164, y], [176 + n * 12, y], [176 + n * 12, 85 + n * 20], [208, 85 + n * 20]];
};

/**
 * The layout of several people's haraxes side by side: two small haraxes at the top right (a, b), each a door agent and a
 * guest on a network of its own, and a manager as wide as both under them. Their ids are `ha`, `ha-door`, `ha-guest`, `ha-own`
 * and the same for `hb`.
 */
export const mini = (id: "ha" | "hb", label: string, tone: DNode["tone"] = "open"): DNode[] => {
  const x = id === "ha" ? 430 : 620;
  return [
    { id, kind: "panel", x, y: 30, w: 170, h: 200, label, tone },
    { id: `${id}-door`, kind: "chip", x: x + 16, y: 90, w: 138, h: 26, label: "door agent", hue: 0 },
    { id: `${id}-guest`, kind: "chip", x: x + 16, y: 126, w: 138, h: 26, label: "guest", hue: 1 },
    { id: `${id}-own`, kind: "pill", x: x + 16, y: 176, w: 138, h: 24, label: "own network · key" },
  ];
};

export const wideManager = (sub = "one harax per person"): DNode => ({ id: "manager", kind: "panel", x: 430, y: 290, w: 360, h: 90, label: "manager", sub, tone: "engine" });

/** The flows of that layout. */
export const W = {
  gwmgr: { id: "gwmgr", kind: "control", pts: [[392, 320], [428, 320]] } satisfies DFlow,
  mgra: { id: "mgra", kind: "control", pts: [[515, 288], [515, 232]] } satisfies DFlow,
  mgrb: { id: "mgrb", kind: "control", pts: [[705, 288], [705, 232]] } satisfies DFlow,
  /** one person's harax to another's: none */
  ab: { id: "ab", kind: "fail", pts: [[602, 130], [618, 130]] } satisfies DFlow,
};

/** The flows the diagrams share, by name; a diagram lists the ones it draws. */
export const F = {
  /** a person's call, with their own key */
  cgw: { id: "cgw", kind: "control", pts: intoGateway(0), msg: "their key" } satisfies DFlow,
  gwmgr: { id: "gwmgr", kind: "control", pts: [[392, 305], [428, 305]] } satisfies DFlow,
  mgrdoor: { id: "mgrdoor", kind: "control", pts: [[515, 288], [515, 228]] } satisfies DFlow,
  mgrproxy: { id: "mgrproxy", kind: "control", pts: [[602, 335], [618, 335]] } satisfies DFlow,
  proxydocker: { id: "proxydocker", kind: "gateway", pts: [[705, 382], [705, 408]] } satisfies DFlow,
  doorguest: { id: "doorguest", kind: "data", pts: [[598, 140], [624, 140]] } satisfies DFlow,
  guestdoor: { id: "guestdoor", kind: "data", pts: [[624, 190], [598, 190]] } satisfies DFlow,
  /** the guest's model call leaves through the door agent, which adds the key */
  doorgw: { id: "doorgw", kind: "gateway", pts: [[446, 200], [392, 200]], msg: "+key" } satisfies DFlow,
  gwmodel: { id: "gwmodel", kind: "gateway", pts: [[208, 310], [190, 310], [190, 385], [164, 385]] } satisfies DFlow,
  /** the guest's way to the internet: none */
  guestweb: { id: "guestweb", kind: "fail", pts: [[778, 200], [790, 200], [790, 235], [798, 235]], blockAt: 0.45 } satisfies DFlow,
  /** a page the guest reads, steering it */
  webguest: { id: "webguest", kind: "fail", pts: [[798, 235], [790, 235], [790, 200], [778, 200]], msg: "a page" } satisfies DFlow,
};
