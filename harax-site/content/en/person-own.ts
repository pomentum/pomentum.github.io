import type { UseCaseText } from "../types";

export const personOwn: UseCaseText = {
  title: "A harax for each person",
  situation: "Alice and Bob each get a pair of containers of their own, with their own network and key. The guard names who is calling and signs it, so nobody can be served someone else's harax by naming them.",
  team: "Teams that offer one agent to many people",
  context:
    "For an organisation that offers an AI agent to many people. With one shared agent, what a document makes it do for one person happens in a place where everything it has seen for the others is in reach.",
  metricLabels: {
    who: "A call reaches the harax of",
    shared: "What two people share",
    life: "A harax lives",
  },
  steps: [
    {
      tag: "problem",
      title: "One agent for everyone",
      body: [
        "Alice's task and Bob's go to the same agent. A document that steers it during Alice's task steers it with everything Bob's task left behind in reach.",
      ],
      metrics: { who: "whoever called last", shared: "everything", life: "always on" },
    },
    {
      tag: "product",
      title: "A key says who is calling, and the guard signs it",
      body: [
        "With LiteLLM, harax treats each LiteLLM user, or each key that has no user, as one person. The ingress of a gateway of your own decides who a person is. Everyone who calls through one key shares one harax, so give each person their own user or key.",
        "The identity guard, a guardrail harax adds to LiteLLM (the ingress of a gateway of your own signs the same header), names who is calling from the key, whatever the request claimed. It builds one header from that: the person, the agent and the model, with the time, signed. The manager refuses a call without a valid signature, so a header a caller wrote, a fallback included, is worth nothing. An earlier version believed such headers, an independent evaluation found it, and it was fixed.",
        "Update the guard and the manager together: a manager that requires the signature, which is the default (`HARAX_CONTEXT_REQUIRED`), refuses a call from a guard that does not sign.",
      ],
      metrics: { who: "the named person" },
    },
    {
      tag: "product",
      title: "Their own harax, never shared",
      body: [
        "People use it as one more model of your gateway, `harax-agent`, with any OpenAI-compatible client. The manager finds Alice's harax, or builds one, and hands the call to its door agent. Bob gets another. Each has its own network, its own key and its own scratch disk, and one person's guest cannot find or reach another's.",
        "The manager remembers whom each harax is for and refuses another identity (a 409 answer), so two people never share one, even if their names would hash alike. `up --mode single` is the other mode: one harax for everyone, for a person or a group that trusts each other.",
      ],
      metrics: { shared: "nothing", life: "while in use" },
    },
    {
      tag: "how",
      title: "Built when needed, gone when idle",
      body: [
        "A harax idle for 20 minutes is removed, with its network and its task key. One older than 20 hours is replaced when idle, before its key expires. When there are more haraxes than the limit, the least recently used idle one goes, or the caller is told to try later (a 429 answer).",
        "The manager deletes the key with the harax. If the gateway refuses, it asks again every minute, and at start it sweeps keys that no harax uses. After a restart it adopts whole haraxes (each door agent says whose it is) and removes broken ones.",
      ],
      metrics: { life: "up to 20 hours" },
    },
    {
      tag: "product",
      title: "No wait for the first call",
      body: [
        "Without spares, a person's first call waits while the manager builds a network, a door agent and a guest. The manager can keep spares built ahead, one by default (`HARAX_WARM_POOL`). A spare holds no key and no person, so it cannot call the model. On a first call the manager gives one to the person, once, and the door agent then holds their key in memory.",
        "On one desktop with a scripted model (2026-12-06), a first call took about 9.5 seconds with Hermes and 3.7 with a spare ready, and about 6.7 seconds with the small stand-in and 0.6 with a spare. The later Go version of the stand-in and of Hermes's start program has not been measured again.",
      ],
    },
  ],
  parts: {
    person: "One pair of containers a person, on a network of its own, with its own key.",
    guard: "Names the person from their key, and signs the person, the agent and the model for the manager.",
    pool: "Haraxes built ahead, one by default, given to a person once.",
  },
  tryIt: {
    text: "The checks for the per-person mode start two people's haraxes and test that one cannot find or reach the other, and that a caller cannot reach another person's harax by naming them. The operations guide says how the warm pool is sized.",
    href: "https://github.com/pomentum/harax/blob/main/docs/guide/operations/setup.md#give-a-person-access",
    linkText: "Read how to give a person access",
  },
  statusNote:
    "Shown by named checks in harax's own end-to-end run for the per-person mode: one person's guest cannot find or reach another's harax, each has its own network, key and scratch disk, a harax is removed when idle, a caller cannot reach another person's harax by naming them or choose the agent or model through headers, and a spare holds no key and no person and is given once. A probe also tries forged identities against a live LiteLLM. Two people never sharing a harax is covered by the manager's tests. These ran on one Docker engine, with the default of 3 people at once, and the identity guarantees were shown against LiteLLM 1.110.2 only. The first-call timings are from one desktop.",
  caveat: "The identity guarantees were shown against LiteLLM 1.110.2 only.",
};
