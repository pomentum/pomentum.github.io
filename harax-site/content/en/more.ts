// The rest of the harax page, on the landing page here: In 30 seconds, At a glance, What it does not protect against, Get started and
// the documentation. The words are harax's own (its README, threat model and operations guide). `code` and
// [words](https://...) or [words](#/...) are rendered as such.

export const sections = {
  summary: "In 30 seconds",
  glance: { num: "At a glance", title: "What harax is made of" },
  limits: { num: "Main limits", title: "What it does not protect against" },
  start: { num: "Setup preview", title: "The setup, as it will ship" },
  docs: { num: "Documentation", title: "Read further" },
  faq: "Questions people ask first: How it works",
};

export const summary: { k: string; v: string }[] = [
  {
    k: "The problem",
    v: "An agent that reads documents, web pages and tool output can be talked into things its user never asked for. If it holds a key and has a network, whoever tricks it can use both.",
  },
  {
    k: "The approach",
    v: "harax does not try to make the agent behave. It arranges that misbehaving gains little: each person's agent runs in a guest that holds no usable key, and a door agent is its only way out.",
  },
  {
    k: "What it is not",
    v: "Not a virtual machine: the boundary is an ordinary Linux container, and a kernel or runtime escape defeats it ([why](#/how/faq-sandbox)). Not a filter: whatever goes through the door goes through ([limits](#/limits)).",
  },
  {
    k: "Status",
    v: "Early. Its checks pass on Docker Desktop on Windows, for a handful of people. An earlier version also passed on a Linux CI runner (2026-12-09); the newest checks and the Go tool have run on Windows only. An installation is one Docker host. By default it runs at most 3 haraxes at once (a setting), tried with a scripted model and the stand-in agent only, and holds each harax to 600 outbound calls an hour ([details](#/how/faq-ready)). No independent security review has been made, and there is no versioned release yet.",
  },
];

export const glance: { k: string; v: string }[] = [
  { k: "What it makes", v: "For each person, a guest (the agent) and a door agent on a network with no way out" },
  { k: "Modes", v: "Per person (the default), or single: one harax for a person or a group that trusts each other" },
  { k: "Calls", v: "Any OpenAI-compatible client, as the model `harax-agent`; or as an A2A (Agent2Agent) agent, protocol versions 1.0 and 0.3, with files in and out where the workspace store is on" },
  { k: "Services", v: "The manager, the engine proxy, the door agent, the key broker and the command line tool, in Go; the identity guard, in Python, runs inside LiteLLM" },
  { k: "Needs", v: "Docker Engine 28.0 or newer with Compose v2.24 or newer, linux/amd64 containers, and Go 1.22 or newer to build the command line tool (Python 3.10 or newer only for `selftest`). Your own LiteLLM, as a container on the same engine, with a database: harax does not deploy it and adds two guardrails to it. Or none: `up --ingress native` runs harax's own ingress and broker, without A2A, tool servers, budgets or the workspace store, on plain HTTP on 127.0.0.1 by default (to serve other machines, give it a certificate and a bind address, or put your own TLS proxy in front). It has run only with the scripted model" },
  { k: "Boundary", v: "An ordinary Linux container (runc), not a virtual machine; a microVM runtime (Kata Containers) has run a whole harax with a stub model, and is not a supported setting yet" },
  { k: "Agents", v: "Hermes Agent by default; the coding agents OpenCode and Codex, or a small stand-in, in its place; your own with one entry in `harax.yaml`" },
  { k: "Configuration", v: "In `harax.yaml` (per-person mode): each agent's image and limits, the model server and the name of the variable that holds its key. Other settings stay in `.env`. `harax apply` puts a changed agent list or limits in force without a restart" },
  { k: "Files", v: "The workspace store keeps each person's files under that person alone, and brings them back in their next harax. It is off by default, and needs LiteLLM and the per-person mode" },
  { k: "Outbound hosts", v: "An agent can be given a list of hosts it may reach: a tunnel through its door agent, to those names only. The guest itself still has no route" },
  { k: "Tool approval", v: "A tool you name can be held by the door agent until someone says yes. The operator answers today, from the command line; this is partly built, and works only for tools served through LiteLLM" },
  { k: "Licence", v: "MIT" },
];

export const limits: { k: string; v: string }[] = [
  { k: "A kernel or runtime escape", v: "Out of scope. The boundary is an ordinary container with capabilities dropped, and one kernel is shared. Keeping apart people who would attack each other is not a claim." },
  { k: "What goes through the door", v: "An agent allowed to call a model can put anything it has seen into a prompt. A third-party model server receives that, and tools that can write or send can be used by an injected agent." },
  { k: "The canary", v: "A tripwire, not a filter. An agent that encodes, splits or paraphrases a secret passes it." },
  { k: "Trusted code and people", v: "The host, its Docker engine, the gateway and its database, the manager and the engine proxy. Whoever controls the engine can get the task keys, and operators see every prompt and answer." },
  { k: "One LiteLLM version", v: "The identity guarantees were shown against LiteLLM 1.110.2. Run the checks against your own." },
  { k: "A2A", v: "An A2A agent is open to every key unless you restrict it in LiteLLM." },
  { k: "Denial of service", v: "Only partly bounded: each harax has limits and a call cap, and the number of haraxes is capped, but a valid key can keep haraxes busy." },
  { k: "The guardrail folder", v: "Whoever can write it can run code in your gateway: the guard reloads its policy file when it changes." },
  { k: "The broker", v: "LiteLLM can limit which routes a key calls, not what a key-making key may make, so the manager's broker can make broad keys." },
  { k: "Supply chain", v: "Images and packages are pinned by digest and hash. That fixes what you run. It does not show it is safe." },
  { k: "The answer", v: "What the agent returns is untrusted. Whoever displays or acts on it must treat it as input." },
  { k: "A listed host", v: "An agent given outbound hosts has a way to send data to them, and the canary cannot see inside the tunnel. The door agents of such agents share one outbound network, which you must make and keep isolated, and a request in the tunnel can reach another site served on the same address." },
  { k: "The inbound key", v: "Whoever holds the key between the gateway and the manager can act as any person: name them, answer their held tool calls, have their workspace removed and, over A2A, put files in their inbox and receive their outbox. Over A2A the manager trusts the gateway's user header, not a signature." },
  { k: "The signed context", v: "The context that names a person stays valid for 5 minutes and carries no one-time number (a nonce), so a copy replayed in that time is accepted." },
  { k: "Approving a held call", v: "Whoever decides a held tool call (today the operator) sees only the first 2 KiB (about 2,000 characters) of its arguments, and a manager restart refuses every held call." },
  { k: "The workspace store", v: "A planted file can reach the person's next session. Whoever holds the gateway's signing key or the store's credential can read or write any workspace, and operators see the files too." },
  { k: "Tenancy", v: "Organisations that distrust each other need one installation and one host each: a stronger runtime does not make them safe to share." },
];

export const start = {
  lead: "Not runnable yet: the code is not public, and these are the steps it will have. Docker Engine 28.0 or newer with Compose v2.24 or newer, linux/amd64 containers, Go 1.22 or newer to build the command line tool, and your own LiteLLM running as a container on the same engine, with a database (or none, with the native ingress). It has been run with Docker Desktop on Windows and, for an earlier version, in CI on Linux, not yet on macOS. The first run needs your LiteLLM connected (see the steps after the commands), or the native ingress, and no model: the scripted stub stands in. Only `selftest` needs nothing of yours, because it brings its own LiteLLM.",
  commands: `# 0. Build the command line tool, once, in the checkout
go build ./operator/cmd/harax

# 1. Try it with no model: the scripted stub and the small stand-in agent
./harax up --stub --guest standin

# 2. The end-to-end and isolation checks
./harax check

# 3. Remove it, with its keys, its LiteLLM entries, its volumes and every person's stored files
./harax down --purge

# To see it work with nothing of yours connected: a throw-away
# installation with a LiteLLM of its own, removed afterwards
./harax selftest`,
  copy: "Copy",
  copied: "Copied",
  next: [
    "Connect your LiteLLM, once: add harax's two guardrails to it (the config and the `src` folder), connect it to harax's gateway network (`up` makes the network), copy `.env.example` to `.env` and set `HARAX_GATEWAY_CONTAINER`.",
    "Run it with Hermes and a model of your own: `./harax up --no-stub --guest hermes`, then `./harax model --base-url http://host.docker.internal:8080/v1 --upstream my-model`.",
    "Give a person access, and call the agent as you call any model, at your LiteLLM's address: the model is `harax-agent`, with the person's own key.",
  ],
};

export const docsHeld =
  "The architecture, the security model, the operations guides, the vocabulary, the feature records and the security policy are published with the code.";

export const docs: { name: string; href: string; what: string }[] = [
  { name: "Architecture", href: "https://github.com/pomentum/harax/blob/main/docs/guide/architecture.md", what: "How the parts fit: the manager, the engine proxy, the door agent, the guest, the keys and the path of a call" },
  { name: "Security model", href: "https://github.com/pomentum/harax/blob/main/docs/guide/security-model.md", what: "What a harax guarantees, the check that shows each guarantee, and, as plainly, what it does not protect against" },
  { name: "Operations", href: "https://github.com/pomentum/harax/blob/main/docs/guide/operations/README.md", what: "Connecting LiteLLM, settings, commands, the warm pool, A2A, metrics, extension points and what to do when something is wrong" },
  { name: "Integrating", href: "https://github.com/pomentum/harax/blob/main/docs/guide/integrating.md", what: "How to bring your own agent, gateway, record of calls or tools, and check that each meets the interface harax expects" },
  { name: "Decisions", href: "https://github.com/pomentum/harax/blob/main/docs/adrs/README.md", what: "Why it is built as it is, one record for each decision, with its status and its evidence" },
  { name: "Vocabulary", href: "https://github.com/pomentum/harax/blob/main/docs/guide/vocabulary.md", what: "The words used here, in the meanings used" },
  { name: "Feature records", href: "https://github.com/pomentum/harax/blob/main/docs/features/README.md", what: "What it does, requirement by requirement, and what is built" },
  { name: "Security policy", href: "https://github.com/pomentum/harax/blob/main/SECURITY.md", what: "Reporting a security problem" },
];
