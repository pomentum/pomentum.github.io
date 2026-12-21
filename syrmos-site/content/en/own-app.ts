import type { UseCaseText } from "../types";

// One story for a developer, not a reader's problem: a small app on the Go SDK, in six steps. It stays beside the problem
// cards (`aside`) and is reached from the spur walkthrough's "Try it" and from the spur part in How it works. No code on the page.
// Source: packages/syrmos-sdk-go on main, docs/guide/sdk.md, its compiled example tests/host/example_standalone_test.go, FEAT-0032.
export const ownApp: UseCaseText = {
  title: "Build your own app on it",
  situation: "A small app, on a desktop or with a web screen, wants an automation of its own, and its authors would rather not write the glue by hand.",
  caveat: "In development: built and tested, but no real app has been built on it yet.",
  team: "Developers of small apps",
  context:
    "A small app that runs on a person's machine, a desktop program or one with a web screen, wants an automation of its own: read something on the machine, act on it, keep working without a server. Its authors write the glue by hand: a loop that polls, retries here and there, passwords kept inside the app, and no clear line for what the app may touch.",
  metricLabels: {
    glue: "The glue the app writes",
    given: "What the person gave it",
    platform: "The platform it needs",
  },
  steps: [
    {
      tag: "problem",
      title: "Glue written by hand",
      body: ["The app polls, retries and keeps its own passwords, and nothing says what it may touch. The next app does it all again, a little differently."],
      metrics: { glue: "by hand" },
    },
    {
      tag: "syrmos",
      title: "A checked engine, and flows of its own",
      body: [
        "With the Go SDK, the app opens an engine: Node and the cell, checked before anything runs from it. The cell's flows live in the app's own store, and a new version is taken in place. A version the cell refuses leaves the last good flows running.",
      ],
      metrics: { glue: "under 80 lines of Go" },
    },
    {
      tag: "how",
      title: "One connection, played by the app",
      body: [
        "The flows read an inbox through a connection, by name. The app plays that connection itself, with a small driver that knows its inbox and nothing of Syrmos. The whole example is under 80 lines of Go, not counting the flows, and the compiler checks it.",
      ],
    },
    {
      tag: "syrmos",
      title: "Given to read, nothing else",
      body: ["The app says what its person gave it: here, one inbox, to read. The SDK gives the driver nothing the app has not named, and asks before the driver hears a call."],
      metrics: { given: "one inbox, to read" },
    },
    {
      tag: "syrmos",
      title: "A write must ask first",
      body: [
        "A driver that writes must ask first, and the SDK passes the question to what the app says was given. A read-only gift says no, so the write is turned back. The example's driver only reads, so the check is the driver's to make. An inbox the app never named is refused with a clear message, and the driver never hears the call.",
      ],
      metrics: { given: "a write needs a yes" },
    },
    {
      tag: "how",
      title: "No platform needed",
      body: ["The cell, its flows and the driver all run on the machine and talk over its own loopback. The app does not need a Syrmos platform to do any of this."],
      metrics: { platform: "none" },
    },
  ],
  parts: {
    spur: "A program of your own that runs cells the way the spur does, and plays its own inbox.",
    cell: "Runs the app's flows, governed, from the engine the app opened.",
  },
  tryIt: {
    text: "The SDK's guide shows the example in full, in Go.",
    href: "https://github.com/pomentum/syrmos/blob/main/docs/guide/sdk.md",
    linkText: "Read the SDK guide",
  },
  statusNote:
    "In development. Built and covered by the SDK's own tests, among them an example of under 80 lines that the compiler checks. An end-to-end test runs a real cell with no platform process, on one Windows machine, from a Node and a cell folder named by hand rather than from an engine. Not yet: a real app built on it; a test that runs a cell from an engine under Node's permission model; any end-to-end test in CI; a published engine, or any engine for macOS; a public tag (its version is 0, so its names can change); a run's trace is not kept. The refusal of a write is not shown by any test: the SDK passes the driver's question to what the app says was given, and the driver must ask it. Not tested with the network switched off. The SDK's guide describes a program on a person's machine. Whether that program shows a desktop window or a web screen is the app's own choice, and no app of either kind has been built on it yet; an app served from elsewhere is not what the guide documents.",
};
