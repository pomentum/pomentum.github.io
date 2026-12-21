import type { UseCaseMeta } from "../types";

// An app of one's own on the Go SDK: a small program on a person's machine opens a checked engine (Node and the cell), keeps the cell's flows in
// its own store, plays one connection, an inbox, with a driver of its own, and is given that inbox to read and nothing else; a write
// to it is refused, and none of it needs the platform.
// Source: packages/syrmos-sdk-go on main, docs/guide/sdk.md and its compiled example tests/host/example_standalone_test.go (under 80
// lines), FEAT-0032. In development: no real app has been built on it yet.

const inside = ["app", "store", "engine", "cell", "c-read"];

export const ownApp: UseCaseMeta = {
  slug: "own-app",
  kind: "devices",
  status: "dev",
  thumb: 4,
  metrics: ["glue", "given", "platform"],
  parts: ["spur", "cell"],
  related: ["beside-the-machines", "connect-services"],
  diagram: {
    w: 960,
    h: 520,
    nodes: [
      { id: "platform", kind: "panel", x: 330, y: 12, w: 300, h: 50, label: "the platform", sub: "not needed here", tone: "neutral", dashed: true },
      { id: "app", kind: "panel", x: 160, y: 100, w: 640, h: 400, label: "your app", sub: "a small program on the machine", tone: "ghost", dashed: true },
      { id: "glue", kind: "panel", x: 240, y: 170, w: 380, h: 150, label: "glue the app wrote itself", sub: "polling · retries · stored passwords", tone: "danger" },
      { id: "store", kind: "panel", x: 190, y: 150, w: 190, h: 60, label: "its own store", sub: "the cell's flows", tone: "neutral" },
      { id: "engine", kind: "panel", x: 190, y: 240, w: 190, h: 60, label: "a checked engine", sub: "Node and the cell", tone: "neutral" },
      { id: "cell", kind: "panel", x: 430, y: 160, w: 200, h: 150, label: "the cell", sub: "governed, runs the flows", tone: "open" },
      { id: "c-read", kind: "chip", x: 450, y: 226, w: 160, h: 30, label: "read the inbox", hue: 0 },
      { id: "driver", kind: "panel", x: 430, y: 360, w: 200, h: 60, label: "the app's own driver", sub: "plays the inbox", tone: "neutral" },
      { id: "given", kind: "pill", x: 430, y: 446, w: 200, h: 26, label: "given: read only" },
      { id: "inbox", kind: "icon", icon: "box", side: "left", x: 840, y: 260, w: 110, h: 96, label: "inbox", sub: "on the machine" },
    ],
    flows: [
      { id: "f-glue", kind: "data", pts: [[622, 245], [730, 245], [730, 308], [838, 308]], msg: "poll" },
      { id: "f-store", kind: "control", pts: [[382, 180], [428, 180]] },
      { id: "f-engine", kind: "control", pts: [[382, 270], [428, 270]] },
      { id: "f-read", kind: "data", pts: [[510, 312], [510, 358]], msg: "read" },
      { id: "f-inbox", kind: "data", pts: [[632, 390], [740, 390], [740, 320], [838, 320]], msg: "two lines" },
      { id: "f-wr-in", kind: "data", pts: [[510, 312], [510, 358]], msg: "write" },
      { id: "f-write", kind: "fail", pts: [[632, 375], [690, 375], [690, 334], [838, 334]], blockAt: 0.45 },
    ],
    steps: [
      // 1 PROBLEM: the glue is written by hand
      { show: ["app", "glue", "inbox", "f-glue"], active: ["f-glue"], state: { glue: "bad" } },
      // 2 a checked engine, and the flows kept in the app's own store
      { show: [...inside, "f-store", "f-engine"], active: ["f-store", "f-engine"], state: { store: "hi", engine: "hi" } },
      // 3 one connection, played by the app's own driver
      { show: [...inside, "f-store", "f-engine", "driver", "inbox", "f-read", "f-inbox"], active: ["f-read", "f-inbox"], state: { driver: "hi", "c-read": "ok", inbox: "ok" } },
      // 4 given to read, nothing else
      { show: [...inside, "driver", "inbox", "given", "f-read", "f-inbox"], active: ["f-read", "f-inbox"], state: { given: "hi", inbox: "ok" } },
      // 5 a write is refused
      { show: [...inside, "driver", "inbox", "given", "f-wr-in", "f-write"], active: ["f-wr-in", "f-write"], blocked: ["f-write"], state: { given: "warn", inbox: "warn" } },
      // 6 no platform needed
      { show: [...inside, "driver", "inbox", "given", "platform", "f-read", "f-inbox"], active: ["f-read", "f-inbox"], state: { platform: "dim", inbox: "ok" } },
    ],
  },
};
