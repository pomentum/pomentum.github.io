import type { DNode, UseCaseMeta } from "../types";
import { F, W, caller, gateway, guard, intoGateway, mini, wideManager } from "./kit";

// One harax for each person: a key says who is calling, the guard names and signs them, the manager believes only the signature,
// finds or builds their harax, and no two people share one; a harax is built when needed, gone when idle, and a spare can be ready.
// Sources (harax): README (A person here is…), docs/architecture.md (The manager's life of a harax, The signed context, The warm pool),
// docs/guide/security-model.md (one person's guest cannot find or reach another's; two people never share a harax; the identity guarantees),
// docs/operations.md (The warm pool), docs/research/RES-0004.md, CHANGELOG.md (Unreleased, Security).

const shared: DNode = { id: "shared", kind: "panel", x: 300, y: 120, w: 300, h: 200, label: "one shared agent", sub: "everything it has seen is in reach", tone: "danger" };

/** One spare: the same panels as a person's harax, under ids of its own. */
const spares: DNode[] = mini("ha", "a spare").map((node) => ({ ...node, id: node.id.replace("ha", "sp1") }));

export const personOwn: UseCaseMeta = {
  slug: "person-own",
  kind: "people",
  status: "shown",
  thumb: 3,
  metrics: ["who", "shared", "life"],
  parts: ["person", "guard", "pool"],
  related: ["one-locked-room", "tricked-anyway"],
  diagram: {
    w: 960,
    h: 520,
    nodes: [
      caller("alice", "person", "Alice", 0, "her own key"),
      caller("bob", "person", "Bob", 1, "his own key"),
      shared,
      caller("caller", "attacker", "a caller", 2, "has a key of their own"),
      gateway(),
      guard(),
      { id: "ctx", kind: "pill", x: 222, y: 164, w: 156, h: 26, label: "signed context", tone: "protected" },
      wideManager(),
      ...mini("ha", "Alice's harax"),
      ...mini("hb", "Bob's harax"),
      ...spares,
    ],
    flows: [
      { id: "sa", kind: "fail", pts: [[164, 85], [232, 85], [232, 170], [298, 170]], msg: "Alice's task" },
      { id: "sb", kind: "fail", pts: [[164, 235], [298, 235]], msg: "Bob's task" },
      { ...F.cgw, msg: "Alice's key" },
      { id: "cgw2", kind: "control", pts: intoGateway(1), msg: "Bob's key" },
      { id: "forge", kind: "fail", pts: intoGateway(2), msg: "names Alice" },
      { id: "gwforged", kind: "fail", pts: [[392, 342], [428, 342]], blockAt: 0.5 },
      W.gwmgr,
      W.mgra,
      W.mgrb,
      { ...W.ab, blockAt: 0.5 },
    ],
    steps: [
      // 1 PROBLEM: one agent for everyone
      { show: ["alice", "bob", "shared", "sa", "sb"], active: ["sa", "sb"], state: { shared: "bad" } },
      // 2 a key says who is calling, the guard signs it, a name a caller writes is worth nothing
      {
        show: ["alice", "bob", "caller", "gateway", "guard", "ctx", "manager", "cgw", "cgw2", "forge", "gwmgr", "gwforged"],
        active: ["cgw", "cgw2", "gwmgr", "forge"],
        blocked: ["gwforged"],
        state: { guard: "hi", ctx: "hi", manager: "hi" },
        sub: { manager: "believes only the signature" },
      },
      // 3 their own harax, never shared
      {
        show: ["alice", "bob", "gateway", "guard", "ctx", "manager", "cgw", "cgw2", "gwmgr", "ha", "ha-door", "ha-guest", "ha-own", "hb", "hb-door", "hb-guest", "hb-own", "mgra", "mgrb", "ab"],
        active: ["mgra", "mgrb", "ab"],
        blocked: ["ab"],
        state: { ha: "ok", hb: "ok" },
      },
      // 4 built when needed, gone when idle
      {
        show: ["manager", "ha", "ha-door", "ha-guest", "ha-own", "hb", "hb-door", "hb-guest", "hb-own", "mgra", "mgrb"],
        active: ["mgra"],
        state: { manager: "hi", hb: "dim" },
        sub: { manager: "idle 20 min: removed · 20 h: replaced" },
      },
      // 5 no wait for the first call: a spare given to a person, once
      {
        show: ["alice", "gateway", "guard", "manager", "sp1", "sp1-door", "sp1-guest", "sp1-own", "cgw", "gwmgr", "mgra"],
        active: ["cgw", "gwmgr", "mgra"],
        state: { sp1: "ok", manager: "hi" },
        sub: { sp1: "given to Alice", manager: "a spare, built ahead: no key · no person" },
      },
    ],
  },
};
