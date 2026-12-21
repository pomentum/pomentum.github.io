import type { UseCaseMeta } from "../types";
import { F, caller, door, gateway, guest, harax, intoGateway, manager, outside } from "./kit";

// When it is tricked anyway: a planted bait value shuts the door and the harax is replaced, and the key it holds is limited. Sources
// (harax): README (Why), docs/guide/security-model.md (the canary row, "The canary is a tripwire, not a filter", a stolen task key cannot make
// keys or read users, teams or spend), docs/operations.md (Metrics and the canary notice, What a task key can spend), docs/architecture.md
// (Keys and secrets).

export const trickedAnyway: UseCaseMeta = {
  slug: "tricked-anyway",
  kind: "damage",
  status: "shown",
  thumb: 2,
  metrics: ["door", "harax", "key"],
  parts: ["canary", "door", "taskkey"],
  related: ["one-locked-room", "person-own"],
  diagram: {
    w: 960,
    h: 520,
    nodes: [
      caller("thief", "attacker", "a thief", 0, "holds a stolen key"),
      caller("model", "model", "model server", 2, "a third party, say"),
      { ...outside("notifier", "chat", "your notifier", 2, "a webhook"), side: undefined },
      gateway(),
      { id: "p-routes", kind: "pill", x: 220, y: 124, w: 160, h: 26, label: "model and MCP routes" },
      { id: "p-rate", kind: "pill", x: 220, y: 164, w: 160, h: 26, label: "60 / min · 2 at once" },
      { id: "p-life", kind: "pill", x: 220, y: 204, w: 160, h: 26, label: "24 hours" },
      { id: "p-budget", kind: "pill", x: 220, y: 244, w: 160, h: 26, label: "a budget" },
      harax(),
      door(),
      guest(),
      { id: "canary", kind: "pill", x: 640, y: 190, w: 120, h: 26, label: "canary", tone: "danger" },
      manager(),
    ],
    flows: [
      { id: "leak", kind: "fail", pts: [[624, 190], [598, 190]], msg: "…secret…" },
      { id: "leak2", kind: "data", pts: [[624, 190], [598, 190]], msg: "base64(…)" },
      { id: "steal", kind: "fail", pts: intoGateway(0), msg: "make a key" },
      F.doorgw,
      F.gwmodel,
      F.mgrdoor,
      { id: "notice", kind: "control", pts: [[602, 335], [702, 335], [702, 385], [798, 385]], msg: "notice" },
    ],
    steps: [
      // 1 a bait value in the guest, seen leaving, the door shuts
      { show: ["gateway", "model", "harax", "door", "guest", "canary", "leak", "doorgw", "gwmodel"], active: ["leak"], blocked: ["doorgw"], state: { door: "bad", canary: "bad" }, sub: { door: "shut" } },
      // 2 the harax is replaced and you are told
      { show: ["harax", "door", "guest", "canary", "manager", "mgrdoor", "notifier", "notice"], active: ["mgrdoor", "notice"], state: { notifier: "ok", manager: "hi", door: "bad" }, sub: { door: "shut", harax: "removed with its key" } },
      // 3 a tripwire, not a filter
      { show: ["gateway", "model", "harax", "door", "guest", "canary", "leak2", "doorgw", "gwmodel"], active: ["leak2", "doorgw", "gwmodel"], state: { canary: "warn", model: "warn" } },
      // 4 a stolen key cannot make keys
      { show: ["thief", "gateway", "p-routes", "steal"], active: ["steal"], blocked: ["steal"], state: { "p-routes": "hi", gateway: "ok" }, sub: { gateway: "403 on keys, users, spend" } },
      // 5 a rate, a life, a budget
      { show: ["gateway", "p-routes", "p-rate", "p-life", "p-budget"], state: { "p-rate": "hi", "p-life": "hi", "p-budget": "hi" }, sub: { gateway: "enforced by the gateway" } },
    ],
  },
};
