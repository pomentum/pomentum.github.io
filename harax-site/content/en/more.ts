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
  { k: "Tricked into using its key", v: "The guest has none. Only the door agent holds a key, made for that person." },
  { k: "Tricked into reaching the internet", v: "The guest has no network but the door agent, which passes four paths by default. A host you list is reached through a tunnel, and no other." },
  { k: "Tricked into serving another person's session", v: "Each person has a harax of their own: its own network, key and scratch disk. The gateway's key names the person, signed, so a forged header counts for nothing." },
  { k: "Tricked into leaking a secret", v: "The guest holds no key to leak. A canary leaving it shuts the door and replaces that harax, but it is a tripwire, not a filter." },
  {
    k: "What it is not",
    v: "Not a virtual machine: the boundary is an ordinary Linux container, and a kernel or runtime escape defeats it ([why](#/how/faq-sandbox)). Not a filter: whatever goes through the door goes through ([limits](#/limits)).",
  },
  {
    k: "Status",
    v: "Early, and the code is not public yet. Checked on Docker Desktop on Windows with a scripted model; no independent review, no release ([details](#/limits)).",
  },
];

export const glance: { k: string; v: string }[] = [
  { k: "What it makes", v: "For each person, a guest (the agent) and a door agent on a network with no way out" },
  { k: "Calls", v: "Any OpenAI-compatible client, as the model `harax-agent`, or an A2A (Agent2Agent) agent" },
  { k: "Agents", v: "Any agent you can run in a container: one entry in `harax.yaml` gives its image, its limits and the model API it calls (chat completions, or the Messages or Responses APIs, which harax translates)" },
  { k: "Needs", v: "Docker Engine 28.0+ with Compose v2.24+ (or a Kubernetes cluster and Helm), Go to build the command line tool, and a gateway: LiteLLM is the reference, or harax's own ingress ([in full](#/how/rest))" },
  { k: "Boundary", v: "An ordinary Linux container (runc), not a virtual machine. A microVM runtime (Kata Containers) and gVisor have run with a stub model only" },
  { k: "Configuration", v: "One `harax.yaml`: agents, limits and most settings. The environment wins. `harax apply` puts live changes in force, `harax up` the rest" },
];

/** The other rows, on How it works. */
export const glanceRest: { k: string; v: string }[] = [
  { k: "Modes", v: "Per person (the default), or single: one harax for a person or a group that trusts each other" },
  { k: "Calls, in full", v: "Any OpenAI-compatible client, as the model `harax-agent`; or as an A2A (Agent2Agent) agent, protocol versions 1.0 and 0.3 (the manager itself answers 0.3 only with `HARAX_A2A_V03`), with files in and out where the workspace store is on" },
  { k: "Services", v: "The manager, the engine proxy, the door agent, the key broker and the command line tool, in Go; the identity guard, in Python, runs inside LiteLLM" },
  { k: "Needs, in full", v: "Docker Engine 28.0 or newer with Compose v2.24 or newer (or a Kubernetes cluster and Helm, [the FAQ](#/how/faq) says how it differs), linux/amd64 containers, and Go 1.22 or newer to build the command line tool (Python 3.10 or newer only for `selftest`). A gateway of your own: LiteLLM, the reference, as a container on the same engine with a database (harax does not deploy it and adds two guardrails to it), or one of your own, with a broker and an ingress that meet harax's two contracts. Or none: `up --ingress native` runs harax's own ingress and broker, without A2A, tool servers, budgets or the workspace store, on plain HTTP on 127.0.0.1 by default (to serve other machines, give it a certificate and a bind address, or put your own TLS proxy in front). It has run only with the scripted model" },
  { k: "Files", v: "The workspace store keeps each person's files under that person alone, and brings them back in their next harax. It is off by default, and needs LiteLLM and the per-person mode (a gateway of your own must serve tools and sign the store's tokens: not yet tried)" },
  { k: "Outbound hosts", v: "An agent can be given a list of hosts it may reach: a tunnel through its door agent, to those names only. The guest itself still has no route" },
  { k: "Tool approval", v: "A tool you name can be held by the door agent until someone says yes. The operator answers today, from the command line; this is partly built, and works only for tools served through your gateway" },
  { k: "Configuration, in full", v: "In `harax.yaml` (per-person mode): each agent's image and limits, the model server and the name of the variable that holds its key, and a `settings:` block for most settings that are not secrets (not the ceilings, the pool and limits, or those read before the file). The environment and `.env` win over the file. `harax apply` also puts a changed agent list in force. A live setting takes effect with `harax apply`, no restart; the others need `harax up`. `harax settings` shows each value, its class and where it came from" },
];

export const limits: { k: string; v: string }[] = [
  { k: "A kernel or runtime escape", v: "Out of scope. The boundary is an ordinary container with capabilities dropped, and one kernel is shared. Keeping apart people who would attack each other is not a claim." },
  { k: "What goes through the door", v: "An agent allowed to call a model can put anything it has seen into a prompt. A third-party model server receives that, and tools that can write or send can be used by an injected agent." },
  { k: "The canary", v: "A tripwire, not a filter. An agent that encodes, splits or paraphrases a secret passes it." },
  { k: "Trusted code and people", v: "The host, its Docker engine (or the Kubernetes cluster), the gateway and its database, the manager and the engine proxy. Whoever controls the engine can get the task keys, and operators see every prompt and answer." },
  { k: "One LiteLLM version", v: "The identity guarantees were shown against LiteLLM 1.110.2. Run the checks against your own." },
  { k: "A2A", v: "With LiteLLM, an A2A agent is open to every key unless you restrict it there." },
  { k: "Denial of service", v: "Only partly bounded: each harax has limits and a call cap, and the number of haraxes is capped, but a valid key can keep haraxes busy." },
  { k: "The guardrail folder", v: "Whoever can write it can run code in LiteLLM: the guard reloads its policy file when it changes." },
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

/** The four that matter most, on the landing page. The whole list is on How it works. */
export const limitsMain: { k: string; v: string }[] = [
  { k: "A kernel or runtime escape", v: "Out of scope: one kernel is shared. Keeping apart people who would attack each other is not a claim." },
  { k: "What goes through the door", v: "An agent allowed to call a model can put anything it has seen into a prompt. Tools that can write or send can be used by an injected agent." },
  { k: "The canary", v: "A tripwire, not a filter. An agent that encodes, splits or paraphrases a secret passes it." },
  { k: "Trusted code and people", v: "The host, its Docker engine, the gateway and its database, the manager and the engine proxy. Operators see every prompt and answer." },
];

export const start = {
  lead: "These are the steps, for when the code is public. You need Docker Engine 28.0 or newer with Compose v2.24 or newer, linux/amd64 containers, and Go 1.22 or newer. The first run needs no model, because a scripted stub stands in, but it does need your gateway, or harax's own ingress.",
  commands: `# 0. Build the command line tool, once, in the checkout
go build ./operator/cmd/harax

# 1. Try it with no model: the scripted stub and the small stand-in agent
./harax up --stub --guest standin

# 2. The end-to-end and isolation checks
./harax check`,
  copy: "Copy",
  copied: "Copied",
  next: [
    "Connect your gateway, once. With LiteLLM, add harax's two guardrails (the config and the `src` folder), join harax's gateway network (`up` makes it), copy `.env.example` to `.env` and set `HARAX_GATEWAY_CONTAINER`.",
    "Give a person access, and call `harax-agent` as you call any model, at your gateway's address, with the person's own key. To see it work with nothing of yours connected, run `./harax selftest`.",
  ],
};

export const docsHeld =
  "The architecture, the security model, the operations guides, the vocabulary, the feature records and the security policy are published with the code.";

export const docs: { name: string; href: string; what: string }[] = [
  { name: "Architecture", href: "https://github.com/pomentum/harax/blob/main/docs/guide/architecture.md", what: "How the parts fit: the manager, the engine proxy, the door agent, the guest, the keys and the path of a call" },
  { name: "Security model", href: "https://github.com/pomentum/harax/blob/main/docs/guide/security-model.md", what: "What a harax guarantees, the check that shows each guarantee, and, as plainly, what it does not protect against" },
  { name: "Operations", href: "https://github.com/pomentum/harax/blob/main/docs/guide/operations/README.md", what: "Connecting your gateway (LiteLLM or your own), settings, commands, the warm pool, A2A, metrics, extension points and what to do when something is wrong" },
  { name: "Integrating", href: "https://github.com/pomentum/harax/blob/main/docs/guide/integrating.md", what: "How to bring your own agent, gateway, record of calls or tools, and check that each meets the interface harax expects" },
  { name: "Decisions", href: "https://github.com/pomentum/harax/blob/main/docs/adrs/README.md", what: "Why it is built as it is, one record for each decision, with its status and its evidence" },
  { name: "Vocabulary", href: "https://github.com/pomentum/harax/blob/main/docs/guide/vocabulary.md", what: "The words used here, in the meanings used" },
  { name: "Feature records", href: "https://github.com/pomentum/harax/blob/main/docs/features/README.md", what: "What it does, requirement by requirement, and what is built" },
  { name: "Security policy", href: "https://github.com/pomentum/harax/blob/main/SECURITY.md", what: "Reporting a security problem" },
];
