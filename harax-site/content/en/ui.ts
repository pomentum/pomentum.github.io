import type { Kind, PartId, Status, Tag } from "../types";

// Every fact here is harax's own, from its README, its threat model, its architecture and its operations guide (the repository is
// not public yet, so the page links to the guides that are public).
export const ui = {
  notPublic: "Not public yet",
  guidesLater: "The guides go public with the code.",
  nav: { useCases: "Use cases", how: "How it works", search: "Search", getStarted: "Preview the setup", github: "GitHub", menu: "Menu", close: "Close" },
  theme: { label: "Colour theme", light: "Light", dark: "Dark" },
  // the dictionary entry, word for word as the harax README has it
  entry: {
    headword: "χάραξ",
    pron: "/ˈxa.ɾaks/",
    pos: "noun",
    def: "Greek for pointed stake or palisade pole, sounding like harness + sandbox. A lightweight pre-sandbox security boundary for ",
    defEm: "fencing in and taming untrusted execution",
  },
  hero: {
    audience: "For teams that offer an AI agent to the people of one organisation, through their own gateway (LiteLLM is the reference, or harax's own ingress), with the agent treated as untrusted.",
    title: "Run an AI agent so that whoever, or whatever, tricks it gains very little: one locked-down pair of containers per person, no usable key inside, one guarded way out.",
    lede: "Step through real situations and see what harax does in each: what the agent can reach, who it works for, and what happens when it is tricked.",
    explore: "Explore use cases",
    notYet: "Code not public yet. Explore the use cases meanwhile.",
    eyebrow: "Early · the code is not public yet",
    early: "Each use case says what shows it: a check you can run, the repository's tests, or a trial that did not fully work.",
  },
  overview: {
    title: "The whole thing on one page",
    caption:
      "A person calls your gateway (LiteLLM, say) with their own key. The manager finds or builds that person's harax: a door agent and a guest on a network with no way out. The guest's model calls leave through the door agent, which adds a key made for that person. Dashed parts are optional: a tunnel to hosts you list, and harax's own ingress in place of the gateway's.",
  },
  gallery: {
    title: "Use cases",
    lede: "Find a situation close to yours and step through it.",
    kind: "Kind",
    status: "Shown by",
    all: "All",
    none: "No use case matches. Clear a filter or the search.",
    steps: (n: number) => `${n} steps`,
    visited: "Opened",
    searchPlaceholder: "Words in a title, a team or a step",
    find: "Find",
    clear: "Clear the words",
    clearAll: "Clear filters",
    count: (n: number, total: number) => (n === total ? `${total} use cases` : `${n} of ${total} use cases`),
  },
  kinds: {
    contain: "Keeping the agent in",
    people: "One for each person",
    damage: "Limiting the damage",
    run: "Running it",
  } satisfies Record<Kind, string>,
  status: {
    shown: "Checked",
    target: "Tested",
    dev: "Tried",
  } satisfies Record<Status, string>,
  statusHelp: {
    shown: "Shown by a named check of harax's own end-to-end run (check, selftest); each says which.",
    target: "Covered by harax's own tests or a trial against LiteLLM; no check of the end-to-end run names it.",
    dev: "Tried once in a research trial, and not a supported setting yet.",
  } satisfies Record<Status, string>,
  statusShort: {
    shown: "shown by a named check of harax's own run.",
    target: "covered by its tests or a trial.",
    dev: "tried once, not a supported setting.",
  } satisfies Record<Status, string>,
  tags: { problem: "Problem", product: "With harax", how: "How it works" } satisfies Record<Tag, string>,
  page: {
    crumbs: "Use cases",
    situation: "The situation",
    step: (n: number, of: number) => `Step ${n} / ${of}`,
    back: "Back",
    next: (t: string) => `Next: ${t}`,
    done: "Back to all use cases",
    hint: "← → step · R replay · Space pause",
    replay: "Replay",
    pause: "Pause",
    play: "Play",
    timeline: "Steps",
    does: "What harax does here",
    howLink: "How it works",
    tryIt: "Try it",
    related: "Related use cases",
    whyStatus: "What shows it",
    verify: "Not yet verified (shown in development only)",
    notFound: "There is no use case here.",
    diagramLabel: (title: string, step: string) => `Diagram of ${title}, ${step}. The step's story beside it describes what it shows.`,
    scrollHint: "Scroll the diagram sideways",
    viewLabel: "Diagram view",
    view3d: "3D",
    seeIt: "See it in harax",
    onePage: "Read it on one page",
    viewFlat: "Flat",
  },
  legend: {
    data: "A message or its reply",
    control: "A call",
    gateway: "A model call, with the key added",
    fail: "Refused, or a leak",
    open: "A harax",
    protected: "Your gateway",
    blocked: "Refused",
  },
  search: {
    label: "Search",
    placeholder: "Search use cases, steps and answers…",
    empty: "Nothing found.",
    hint: "↑ ↓ choose · Enter open · Esc close",
    useCase: "Use case",
    stepOf: (n: number) => `Step ${n}`,
  },
  how: {
    title: "How it works",
    lede: "Every use case rests on the same five ideas. Each links to the use cases that show it best.",
    five: "Five ideas",
    more: "The other parts you meet",
    seeIn: "See it in",
    rest: "The rest at a glance",
    limitsAll: "What it does not protect against, in full",
    faq: "Questions people ask first",
  },
  footer: {
    source: "Source",
    pomentum: "Pomentum",
    note: "harax is early software: read what it does not protect against before you rely on it. LiteLLM, Hermes Agent and Docker are other projects' software, not affiliated with harax.",
  },
  // each answer as harax's own documents give it
  faq: [
    {
      q: "Who is harax for?",
      a: "People who run an AI agent for the people of one organisation, who accept that the operator can see their haraxes, and who run a gateway, LiteLLM being the one it is shown with (or harax's own ingress, with its limits). The agent is treated as untrusted. Keeping apart people who would attack each other is not a claim: they share one kernel.",
    },
    {
      id: "faq-container",
      q: "Why not just a container with no network?",
      a: "A container with no network cannot call a model, so the agent could do nothing useful. harax gives it exactly one way out: calls to your gateway through a door agent, which adds a key made for that person and passes only four paths by default. It also names the person from their own key at your gateway, builds one pair of containers for each person, and removes it when it is idle or when the canary trips. It is not a stronger boundary than a plain container: both are ordinary Linux containers, so a kernel escape defeats both.",
    },
    {
      id: "faq-sandbox",
      q: "Is it a sandbox?",
      a: "Not in the full sense, and its name says so: a pre-sandbox boundary. The boundary is an ordinary Linux container (runc, the standard container runtime) with its capabilities dropped, not a virtual machine. A flaw in the kernel or in runc that lets a process leave its container defeats a harax. A microVM is the next step: a small virtual machine with a kernel of its own, such as Kata Containers. harax can ask the engine for one for each guest. A whole harax has run in Kata Containers 4.4.0, and in gVisor (a user-space kernel that passes fewer system calls to the host's kernel), with a stub model and passed the live checks. A guest in Kata starts slower: on one laptop, in WSL 2 with nested virtualisation, a bare guest answered in about 2.4 seconds, against 0.6 with the ordinary runtime, and a person's first call took about 8 seconds, against about 6. A guest in a virtual machine cannot find its door agent by name, so the manager gives it its door agent's address. A run with a real model server and a native Linux host are not shown. So neither is a supported setting yet ([the setup and the trial](#/how/runtime)).",
    },
    {
      q: "What does a tricked agent gain?",
      a: "Very little, by design: no key the gateway accepts, no network but its door agent (and tunnels through it to the hosts you list, if you list any), four paths it may call by default, and a harax of its own that goes away. But what goes through the door goes through: an agent that may call a model can put anything it has seen into a prompt, and if tools can write or send, an injected agent can use them. Give it only tools you would let a stranger who read the same documents use.",
    },
    {
      id: "faq-litellm",
      q: "Does it need LiteLLM?",
      a: "By default, yes: your own LiteLLM, run as a container on the same Docker engine, with a database. harax does not deploy it. It adds two guardrails to it, and a network. LiteLLM does four jobs here. Its guardrail names who is calling. It holds the `harax-agent` model entry that points at the manager. It makes each harax's task key. It keeps the budgets and the tool-server grants. `up` refuses to start unless LiteLLM has loaded both guardrails. Or no: `up --ingress native` runs harax's own ingress and key broker in its place, and each person gets a key from `harax person add`. That has no A2A, no tool servers, no budgets and no workspace store. It handles one model and works only in per-person mode. It uses plain HTTP on 127.0.0.1 by default. To serve other machines, give it a certificate and a bind address, or put your own TLS proxy in front. It has run only with the scripted model. Or a gateway of your own, with a broker and an ingress that meet harax's contracts (next question).",
    },
    {
      q: "Can another gateway take LiteLLM's place?",
      a: "Yes, built but not yet tried with a real one. `up --broker external --ingress external` runs harax with a gateway of your own. You bring a broker that meets harax's broker contract and an ingress that signs who is calling. `harax gateway manifest` lists what to set up in the gateway, and `harax check` holds the two contracts. harax cannot check that your gateway serves what you say it does. No `selftest` covers this profile, and `check` skips the checks that need the gateway's administration. It has been run only against harax's own broker as a stand-in, not a gateway of another make. Or harax's own native ingress (`up --ingress native`) takes the entry point, and the native broker (`up --broker native`) replaces only the part that makes keys and forwards model calls, both with the limits above. Only the scripted stub model has run through them live.",
    },
    {
      q: "Which LiteLLM versions work, and does it need a paid licence?",
      a: "The identity guarantees were shown against LiteLLM 1.110.2 only. Other versions are not stated: run `check` against yours before you rely on it. harax's own self-test runs on an unmodified LiteLLM 1.110.2 container with no licence key set, so what that test covers needs no LiteLLM Enterprise licence. LiteLLM's own docs do not say which of the key-level settings harax uses are open source, so check yours.",
    },
    {
      q: "What does it run on?",
      a: "Docker only: Docker Engine 28.0 or newer, Compose 2.24 or newer, linux/amd64 containers. It has been run on Docker Desktop for Windows and, for an earlier version, in CI on Linux, not yet on macOS. Rootless Docker is untested. Only the Docker engine is supported: the manager and the engine proxy speak its API, and Podman and Kubernetes have not been tried. Each harax takes one Docker network, and the default address pools hold about 30.",
    },
    {
      q: "What does a harax cost in resources?",
      a: "These are limits, not measurements. A Hermes, OpenCode or Codex guest gets 1 GiB of memory with no swap, 1 CPU and 256 MiB of scratch space, and the small stand-in agent 256 MiB and half a CPU. Each door agent gets 64 MiB. The manager, the engine proxy and the key broker each hold 64 MiB or less. By default a harax is removed after 20 minutes idle.",
    },
    {
      id: "faq-ready",
      q: "Is it ready for production?",
      a: "Not yet. It is early. Its checks pass on Docker Desktop on Windows, for a handful of people. An earlier version also passed on a Linux CI runner; the newest checks have run on Windows only. An installation is one Docker host. By default it runs at most 3 haraxes at once (a setting), tried with a scripted model and the stand-in agent only, and holds each harax to 600 outbound calls an hour. No independent security review has been made, and there is no versioned release yet. The security model lists what it does not protect against, and the operator, the gateway and its database can read every prompt and answer.",
    },
  ],
};

export type Ui = typeof ui;

/** Words explained where a walkthrough first uses them. */
export const glossary: { id: string; re: RegExp; def: string }[] = [
  { id: "litellm", re: /\bLiteLLM\b/, def: "The reference gateway harax is added to: it verifies callers and routes model calls. You run your own." },
  { id: "guest", re: /\bguests?\b/i, def: "The container an agent runs in. It has no key the gateway accepts and, by default, no network but its door agent." },
  { id: "door", re: /\bdoor agents?\b/i, def: "The container beside a guest that is its one way in and out, and holds its key." },
  { id: "canary", re: /\bcanary\b/i, def: "A secret-looking value planted in a guest, which shuts the door if it leaves." },
  { id: "taskkey", re: /\btask keys?\b/i, def: "The gateway key a harax works with, made for one person's harax." },
  { id: "a2a", re: /\bA2A\b/, def: "The Agent2Agent protocol. harax can be an A2A agent of the gateway." },
];

export const partText: Record<PartId, { name: string; line: string; body: string }> = {
  network: {
    name: "A network with no way out",
    line: "The guest and its door agent share an internal network with no route to the internet, and no address of the host.",
    body: "Only the door agent resolves by name, so the guest cannot find the gateway, its database or the host. Each person has a network of their own, so one person's guest cannot find another's.",
  },
  door: {
    name: "The door agent",
    line: "The one way in and out of a harax: it holds the key, and passes a short list of calls.",
    body: "By default the guest calls four paths only (an agent's entry can name another model API), never the gateway's admin routes. The door agent adds a key made for that person to each model call, passes only a short list of headers and body fields, counts calls, and takes at most 8 at once. An agent given a list of outbound hosts also gets a tunnel through the door agent to those names only: the guest itself still has no route and no name lookup.",
  },
  person: {
    name: "A harax for each person",
    line: "A person is whoever your gateway says is calling. Each gets a pair of containers of their own.",
    body: "Built on the first call, removed after 20 minutes idle, replaced after 20 hours. Everyone who calls through one key shares one harax, so give each person their own user or key. A person may hold one harax for each agent they use, 2 by default. The other mode, single, is one harax for a person or a group that trusts each other.",
  },
  guard: {
    name: "The identity guard",
    line: "A guardrail in LiteLLM that names who is calling, and signs it. harax's native ingress, or the ingress of a gateway of your own, does the same.",
    body: "It builds one header from the key: the person, the agent and the model, with the time, signed. On a chat call the manager believes only that, so a header a caller wrote is worth nothing. The guard and the manager are updated together.",
  },
  canary: {
    name: "The canary",
    line: "A planted secret that shuts the door if it leaves a guest.",
    body: "The door agent looks at every call. A canary seen leaving shuts that door, and the manager replaces that harax, with its key, within 2 minutes (in single mode, which has no manager, the door stays shut until it gets a new key). It catches the value as it is, not an encoded one: a tripwire, not a filter. It sees nothing inside a tunnel to a listed host. Where the workspace store is on, a tripped canary also puts the person's files back to how they were when that harax was given.",
  },
  taskkey: {
    name: "The task key",
    line: "The key a harax works with: made for it alone, limited and temporary.",
    body: "It reaches model and tool routes only, works at 60 requests a minute and 2 at once, lives 24 hours (30 days in single mode, where `up` makes it) and has a budget the operator sets. It is deleted with its harax.",
  },
  pool: {
    name: "The warm pool",
    line: "Spare haraxes built ahead, so a first call does not wait for a build.",
    body: "A spare holds no key and no person, and is given to one person once. Only the default agent has spares. Each spare takes two containers of `HARAX_MAX_PIECES` (the cap on harax containers), but does not count in `HARAX_MAX_GUESTS` (the cap on haraxes). Raise both together. A spare cannot call the model before it is given, so it does not warm a model's prompt cache. `pool on N` and `pool off` set it until the manager restarts.",
  },
  proxy: {
    name: "The engine proxy",
    line: "The only part that touches the Docker engine, and it refuses by default.",
    body: "It passes the few calls the manager needs to make and remove a harax's containers and networks, with the settings the proxy checks, and forwards its own copy of what it checked. It also holds the manager's lease: one manager serves an instance.",
  },
  runtime: {
    name: "A stronger runtime",
    line: "A microVM or a user-space kernel for each guest, asked of the engine.",
    body: "You install the runtime, list it in the engine's `daemon.json` and set `HARAX_GUEST_RUNTIME` to its name: `kata`, or `runsc` for gVisor, which the engine's `daemon.json` lists with its `path`. `up` refuses to start when the engine lacks it. Only the guest gets it, never the door agent. Kata needs a host with hardware virtualisation; gVisor does not. On a second Docker engine inside WSL 2 (with nested virtualisation) on one laptop, a whole harax has run with its guest in Kata Containers 4.4.0, which gives it a kernel of its own, and in gVisor, with a stub model, and passed the live checks. A bare guest answered in about 2.4 seconds in Kata, 0.6 in gVisor and 0.6 with the ordinary runtime. A person's first call took about 8 seconds in Kata and about 6 in gVisor and with the ordinary runtime. A guest in a virtual machine cannot find its door agent by name, because Docker's name lookup runs outside it, so the manager gives the guest its door agent's address. A run with a real model server, Firecracker and a native Linux host are not shown. So it is not a supported setting yet.",
  },
  a2a: {
    name: "A2A",
    line: "harax can be an agent in your gateway for the Agent2Agent protocol, 1.0 and 0.3.",
    body: "It needs the per-person mode and is off until `up --a2a`. A key must belong to a LiteLLM user. By default LiteLLM lets every key call an agent: restrict who can. Where the workspace store is on, a caller's files go to the person's `inbox/` and results come back from `outbox/` (at most 8 files and 8 MiB). A guest that keeps conversations does so by `contextId`; otherwise each message stands alone. `up` registers two agents in LiteLLM, `harax-agent` (answers in 1.0) and `harax-agent-v03` (answers in 0.3), because an agent answers in the version of its card only. LiteLLM turns a 0.3 call into 1.0 before it reaches the manager. `HARAX_A2A_V03` makes the manager answer 0.3 itself, for a gateway that sends it 0.3 straight. Only the manager's own tests show this: no gateway has sent it 0.3 yet. LiteLLM's chat route (a model named `a2a/NAME`) does not pass the agent's headers, so the manager refuses that call for lack of an identity, with or without the setting.",
  },
  witness: {
    name: "A witness",
    line: "An optional endpoint that receives one record for each call a guest makes.",
    body: "So that something other than the gateway records what crosses each door.",
  },
};
