import type { UseCaseText } from "../types";

export const oneLockedRoom: UseCaseText = {
  title: "An agent that reads the web, in a room with one door",
  situation: "The agent has no key the gateway accepts and no network, only a door agent beside it that passes a short list of calls. (An agent you give outbound hosts gets a tunnel to those names only.)",
  team: "Teams that give an agent documents, web pages or tools",
  context:
    "For a team that lets an AI agent read documents, web pages and tool output. Any of them can talk the agent into something its user never asked for. If the agent holds a key and has a network, whoever tricks it can use both.",
  metricLabels: {
    route: "The guest's way to the internet",
    key: "Keys the guest holds that the gateway accepts",
    paths: "Paths the guest may call",
  },
  steps: [
    {
      tag: "problem",
      title: "A tricked agent with a key and a network",
      body: [
        "An agent that reads a web page can be steered by text in it: a prompt injection. If the agent has a key and a way out, the page's author now has both.",
        "harax does not try to make the agent behave. It arranges that misbehaving gains very little.",
      ],
      metrics: { route: "the internet", key: "one that works", paths: "any" },
    },
    {
      tag: "product",
      title: "A pair of containers, and no way out",
      body: [
        "For each person, harax builds two containers on a network of their own: the guest, which runs the agent, and the door agent beside it. The guest can reach exactly one other container, the door agent. Think of it as the person's own locked room for their agent.",
        "The network is an internal Docker network: it has no route to the internet. Only the door agent resolves by name, so the guest cannot find the gateway, its database or the host. The host has no address on that network either, in Docker's isolated gateway mode.",
      ],
      metrics: { route: "none" },
    },
    {
      tag: "product",
      title: "The key stays with the door agent",
      body: [
        "The key your gateway accepts lives in the door agent only. When the guest makes a model call, the call goes to the door agent, which adds a key made for that person and sends it on to your gateway, and so to the model server.",
        "The guest has an API key of its own for talking to its door agent, and a planted canary: neither opens anything at the gateway. The key the door agent adds is made for that one harax, reaches model and tool routes only, and lasts 24 hours (30 days in single mode).",
      ],
      metrics: { key: "none" },
    },
    {
      tag: "how",
      title: "A short list of paths",
      body: [
        "By default the guest can call four paths: chat completions, embeddings, the model list and MCP (the tool protocol). An agent's entry can name another model API, such as Codex's Responses API, in their place. It cannot reach the gateway's admin routes, and the door agent refuses paths that could mean another.",
        "Of what the guest sends, only a short list of headers reaches the gateway, and nothing it sends removes the door agent's. The door agent takes at most 8 calls at once.",
      ],
      metrics: { paths: "four" },
    },
    {
      tag: "how",
      title: "Read-only, no capabilities",
      body: [
        "Both containers have a read-only root, run as a user that is not root, with all capabilities dropped, no new privileges, no swap, no devices and limits on memory, processes and CPU. Neither publishes a port or mounts a folder of the host (in single mode the door agent reads two secret files).",
        "Nothing the agent writes outlives its container, unless you turn on the workspace store: `/tmp` is in memory.",
      ],
    },
    {
      tag: "how",
      title: "Built by a proxy that says no",
      body: [
        "The manager that builds these containers does not hold the Docker socket. It asks the engine proxy, which passes a few calls (make or remove a harax's containers and networks, with the settings above) and refuses everything else, including any container option it does not know.",
        "So a flaw in the manager cannot ask the engine for a privileged container.",
      ],
    },
  ],
  parts: {
    network: "An internal network of the pair's own: no route out, no host address.",
    door: "The one way in and out, holding the key the guest never sees.",
    proxy: "Lets the manager make harax pieces and nothing else.",
  },
  tryIt: {
    text: "With nothing of yours connected, a throw-away installation shows it: the self-test starts one with a LiteLLM of its own, checks both modes end to end and removes everything.",
    href: "https://github.com/pomentum/harax#check-it",
    linkText: "Read how to check it",
  },
  statusNote:
    "Shown by named checks of harax's own end-to-end run (`./harax check`, and `selftest` for a throw-away installation): the guest has no route to the internet, cannot find the gateway, its database or the host, holds no key the gateway accepts, calls four paths only (the default), and both containers run read-only without capabilities. The engine proxy's default deny is checked too. The newest of them have run on Docker Desktop on Windows only; an earlier version also ran on a Linux CI runner.",
};
