import type { DiagramDef } from "../types";
import { F, caller, docker, door, gateway, guard, guest, harax, manager, outside, proxy } from "./kit";

// The whole thing, after harax's own README: a person calls the operator's LiteLLM with their own key; its guardrail names who
// they are; the manager finds or builds that person's harax (a door agent and a guest on a network with no way out), through an
// engine proxy that says no to everything but harax pieces; the guest's own model calls leave through the door agent, which adds
// a key made for that person.

export const overview: DiagramDef = {
  w: 960,
  h: 520,
  nodes: [
    caller("alice", "person", "a person", 0, "asks for harax-agent"),
    caller("model", "model", "model server", 2, "OpenAI-compatible"),
    { ...outside("web", "globe", "the internet", 1, "no route from the guest"), side: undefined },
    gateway(),
    guard(),
    harax(),
    door(),
    guest(),
    manager("one per person · key broker"),
    proxy(),
    docker(),
    { ...outside("listed", "globe", "a listed host", 0, "only if you give one"), side: undefined, dashed: true },
    { id: "native", kind: "pill", x: 222, y: 168, w: 156, h: 26, label: "or: native ingress", dashed: true },
  ],
  flows: [{ id: "tunnel", kind: "data", pts: [[520, 134], [520, 100], [798, 100]], label: "tunnel", labelAt: 0.75 }, { id: "taskkey", kind: "control", pts: [[430, 346], [392, 346]], msg: "task key" }, F.cgw, F.gwmgr, F.mgrdoor, F.mgrproxy, F.proxydocker, F.doorguest, F.guestdoor, F.doorgw, F.gwmodel, F.guestweb],
  steps: [
    {
      show: ["alice", "model", "web", "listed", "native", "gateway", "guard", "harax", "door", "guest", "manager", "proxy", "docker", "tunnel", "taskkey", "cgw", "gwmgr", "mgrdoor", "mgrproxy", "proxydocker", "doorguest", "guestdoor", "doorgw", "gwmodel", "guestweb"],
      active: ["tunnel", "taskkey", "cgw", "gwmgr", "mgrdoor", "doorguest", "guestdoor", "doorgw", "gwmodel", "mgrproxy", "proxydocker"],
      blocked: ["guestweb"],
    },
  ],
};
