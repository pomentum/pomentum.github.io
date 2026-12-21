import type { UseCaseText } from "../types";

export const trickedAnyway: UseCaseText = {
  title: "When it is tricked anyway",
  situation: "A planted bait value shuts the door if it leaves and that harax is replaced, and the key the harax holds can reach model and tool routes only, with a rate, a life and a budget.",
  team: "Teams that want to hear of misbehaviour, and to know what a leak can cost",
  context:
    "For an operator who accepts that an agent which is allowed to call a model can put anything it has seen into a prompt. Give it only tools you would let a stranger who read the same documents use. This case is about hearing of a leak, and about what a stolen key could do.",
  metricLabels: {
    door: "The door agent",
    harax: "That harax",
    key: "A stolen key reaches",
  },
  steps: [
    {
      tag: "product",
      title: "A bait value, and the door shuts",
      body: [
        "`up` plants a secret-looking value, the canary, in the guest's environment, and tells the door agent. It opens nothing: it is bait.",
        "The door agent looks at every call. A canary seen leaving the guest, in a call with a body or without, shuts that door. The door marks its own \"shut\" answer so that the manager can tell it from a guest's 503.",
      ],
      metrics: { door: "shut", harax: "running", key: "—" },
    },
    {
      tag: "how",
      title: "The harax is replaced, and you are told",
      body: [
        "The manager finds the shut door by the next call or by its check each minute. It removes that harax's containers, network and task key, within 2 minutes, and logs a `canary` event. The next call from that person builds a new harax. Nobody else's is touched. In single mode, which has no manager, the door stays shut, restarts included, until it gets a new key.",
        "With `HARAX_CANARY_NOTICE_URL` set, the manager also posts one JSON object to that address: a sentence, the event, the harax's name and the time. It holds no person and no key. A failed post is tried 3 times, then counted in a metric.",
      ],
      metrics: { harax: "replaced" },
    },
    {
      tag: "how",
      title: "A tripwire, not a filter",
      body: [
        "The canary catches the planted value sent as it is: in a body, in a passed header or in an escaped string. An agent that encodes, splits or paraphrases a secret passes it.",
        "It is evidence of one kind of misbehaviour, not protection of your data.",
      ],
      metrics: { door: "open", harax: "running" },
    },
    {
      tag: "how",
      title: "A stolen key cannot make keys",
      body: [
        "A key the agent's calls carry could be stolen from a log, a container or the person's own mistake. So the manager asks a broker for a task key made for that one harax, and hands it to its door agent only. The broker alone holds the gateway key that makes and deletes keys. The manager holds the broker's key, not the gateway's.",
        "The task key is of LiteLLM's `llm_api` type. It reaches the routes of model and MCP calls, and a call to a route of keys, users, teams or spend gets a 403. A key without the type would reach `/key/generate` and `/spend/logs` too.",
      ],
      metrics: { key: "model, MCP only" },
    },
    {
      tag: "how",
      title: "A rate, a life, a budget",
      body: [
        "The key works at 60 requests a minute, 2 at once, for 24 hours (30 days in single mode). `HARAX_TASK_KEY_BUDGET` is what it may spend over its life, and once spent LiteLLM refuses its calls with `budget_exceeded`. The budget counts what the agent's model calls cost at the price LiteLLM has for the model, so give the model entry a price.",
        "A budget on a person's own key does not limit what their agent spends inside: that is the task key's.",
      ],
      metrics: { key: "model, MCP, 24 hours, a budget" },
    },
  ],
  parts: {
    canary: "Bait that shuts the door when it leaves, and gets that harax replaced.",
    door: "Looks at every call, shuts on the canary, and holds the task key.",
    taskkey: "A key made for one harax, limited to model and tool routes, a rate, a life and a budget that the gateway enforces.",
  },
  tryIt: {
    text: "`selftest` trips the canary on purpose, in a throw-away installation of its own, and shows the door shut and the harax replaced. `check --canary` does the same on your running installation, and removes its haraxes. The operations guide also lists what a task key can spend.",
    href: "https://github.com/pomentum/harax/blob/main/docs/guide/operations/monitoring.md#metrics-and-the-canary-notice",
    linkText: "Read about the canary notice",
  },
  statusNote:
    "Steps 1 to 3, the canary, are shown by named checks of harax's own end-to-end run when it is started with `check --canary`, which `selftest` runs: a canary leaving a guest shuts that door and replaces that harax, with its task key. The manager's tests cover that it acts only on the door's own marked answer. Steps 4 and 5, the key, are only tested: the manager's tests and a trial against LiteLLM cover that a stolen task key cannot make keys or read users, teams or spend, and that a key does not outlive its harax, and no check of the end-to-end run names them. A budget's effect was observed in a local experiment on 2026-12-09 against a LiteLLM fixture: with a model priced at 0.0005 a token and a budget of 0.002, the third call was refused, once the calls' cost had passed the budget. Whether LiteLLM serves the call that crosses the line was not measured, so treat the budget as a limit that one call may overshoot.",
  caveat: "A tripwire, not a filter. The key's limits are tested, not checked end to end.",
};
