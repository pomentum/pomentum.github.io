import type { UseCaseMeta } from "../types";
import { F, caller, docker, door, gateway, guest, harax, manager, outside, proxy } from "./kit";

// An agent that reads documents and web pages, in a pair of containers on a network with no way out. Sources (harax): README
// (Why, How it works), docs/guide/security-model.md (what a harax guarantees), docs/guide/architecture.md (the door agent), docs/guide/operations/
// (what the engine proxy allows).

export const oneLockedRoom: UseCaseMeta = {
  slug: "one-locked-room",
  kind: "contain",
  status: "shown",
  thumb: 3,
  metrics: ["route", "key", "paths"],
  parts: ["network", "door", "proxy"],
  related: ["person-own", "tricked-anyway"],
  diagram: {
    w: 960,
    h: 520,
    nodes: [
      { ...outside("page", "attacker", "a poisoned page", 1, "text the agent reads"), side: undefined },
      { ...outside("web", "globe", "the internet", 1, "no route from the guest"), side: undefined },
      caller("model", "model", "model server", 2, "OpenAI-compatible"),
      gateway(),
      harax(),
      door(),
      guest(),
      manager(),
      proxy(),
      docker(),
    ],
    flows: [F.webguest, F.doorguest, F.guestdoor, F.guestweb, F.doorgw, F.gwmodel, F.mgrproxy, F.proxydocker],
    steps: [
      // 1 PROBLEM: a steered agent with a key and a network
      { show: ["page", "guest", "webguest"], active: ["webguest"], state: { guest: "bad" } },
      // 2 a pair of containers, and no way out
      { show: ["web", "harax", "door", "guest", "doorguest", "guestdoor", "guestweb"], active: ["doorguest", "guestdoor", "guestweb"], blocked: ["guestweb"], state: { door: "hi", harax: "ok" } },
      // 3 the key stays with the door agent
      { show: ["gateway", "model", "harax", "door", "guest", "guestdoor", "doorgw", "gwmodel"], active: ["guestdoor", "doorgw", "gwmodel"], state: { door: "hi", gateway: "ok" } },
      // 4 a short list of paths
      { show: ["gateway", "model", "harax", "door", "guest", "guestdoor", "doorgw", "gwmodel"], active: ["guestdoor", "doorgw"], state: { door: "hi" }, sub: { door: "4 paths by default · 8 at once" } },
      // 5 read-only, no capabilities
      { show: ["harax", "door", "guest", "doorguest", "guestdoor"], state: { guest: "ok", door: "ok" }, sub: { harax: "read-only · not root · no capabilities", guest: "writes vanish" } },
      // 6 built by a proxy that says no
      { show: ["harax", "door", "guest", "manager", "proxy", "docker", "mgrproxy", "proxydocker"], active: ["mgrproxy", "proxydocker"], state: { proxy: "hi" } },
    ],
  },
};
