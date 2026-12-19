// The shape of every use case. A use case is two files:
//   content/diagrams/<slug>.ts  what is drawn and what each step shows (no prose, no language)
//   content/en/<slug>.ts        the words, step by step
// Facts come only from harax's own README, threat model, architecture and operations guide. Where one cannot be found, the words
// file says TODO(verify) in its `verify` list, and the page says nothing it cannot back.

export type Status = "shown" | "target" | "dev";
export type Kind = "contain" | "people" | "damage" | "run";
export type Tag = "problem" | "product" | "how";

/** A part of harax that "What harax does here" and "How it works" name. */
export type PartId =
  | "network"
  | "door"
  | "person"
  | "guard"
  | "canary"
  | "taskkey"
  | "pool"
  | "proxy"
  | "runtime"
  | "a2a"
  | "witness";

export type IconName =
  | "sensor"
  | "fridge"
  | "chat"
  | "github"
  | "tracker"
  | "database"
  | "bucket"
  | "person"
  | "reviewer"
  | "agent"
  | "assistant"
  | "machine"
  | "globe"
  | "key"
  | "cart"
  | "model"
  | "attacker"
  | "log"
  | "synth"
  | "pad"
  | "keyboard"
  | "box"
  | "building"
  | "printer"
  | "scanner"
  | "graph"
  | "sheet";

export type Tone = "engine" | "open" | "protected" | "neutral" | "danger" | "ghost";

export interface DNode {
  id: string;
  /**
   * panel: a rounded panel with a cut corner and a stacked layer (the gateway, a harax, the manager)
   * bar:   a vertical bar with a rotated label
   * hbar:  a horizontal bar (the Docker engine)
   * chip:  a small row inside a panel (a door agent, a guest)
   * icon:  a real-world thing on the edge (a person, a model server, the internet)
   * pill:  a small label (a key, a note)
   */
  kind: "panel" | "bar" | "hbar" | "chip" | "icon" | "pill";
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: Tone;
  icon?: IconName;
  dashed?: boolean;
  /** icon only, 3D view: its label beside it instead of below, for icons stacked in a column */
  side?: "left" | "right" | "above";
  /** chip only: which colour its square takes (0 to 3) */
  hue?: 0 | 1 | 2 | 3;
}

/** data: a message or its reply (green) · control: a call (blue) · gateway: a model call with the key added (amber) · fail: a refusal, an attack or a leak (red) */
export type FlowKind = "data" | "control" | "gateway" | "fail";

export interface DFlow {
  id: string;
  kind: FlowKind;
  /** the line's corners, from where it starts to where its arrow points */
  pts: [number, number][];
  /** a pill that travels along the line instead of a dot */
  msg?: string;
  /** a word written beside the line */
  label?: string;
  /** where the label sits, as a fraction of the line's length (0.5 by default) */
  labelAt?: number;
  /** when blocked, where the red × stands, as a fraction of the line's length (0.5 by default) */
  blockAt?: number;
}

export type NodeState = "hi" | "warn" | "bad" | "ok" | "dim";

export interface DStep {
  /** every node and flow drawn at this step; when absent, the previous step's, with `add` and `drop` applied */
  show?: string[];
  add?: string[];
  drop?: string[];
  /** nodes marked at this step */
  state?: Record<string, NodeState>;
  /** flows whose messages move at this step */
  active?: string[];
  /** flows stopped at a red × halfway */
  blocked?: string[];
  /** nodes lit one after another, as a run's trace */
  trace?: string[];
  /** a node's sub-label for this step (a state that changes, a count) */
  sub?: Record<string, string>;
}

export interface DiagramDef {
  w: number;
  h: number;
  nodes: DNode[];
  flows: DFlow[];
  steps: DStep[];
}

export interface UseCaseMeta {
  slug: string;
  kind: Kind;
  status: Status;
  diagram: DiagramDef;
  /** the step drawn on the gallery card (0-based) */
  thumb: number;
  /** the metric keys, in the order of the strip */
  metrics: string[];
  parts: PartId[];
  related: string[];
}

export interface StepText {
  tag: Tag;
  title: string;
  body: string[];
  /** a value per metric key; a key left out keeps the previous step's value */
  metrics?: Record<string, string>;
}

export interface UseCaseText {
  title: string;
  situation: string;
  /** a short line beside the status where the badge alone would mislead */
  caveat?: string;
  team: string;
  /** "The situation": who this is for and what goes wrong without harax */
  context: string;
  metricLabels: Record<string, string>;
  steps: StepText[];
  /** a line per part: what it does in this scenario */
  parts: Partial<Record<PartId, string>>;
  tryIt: { text: string; href?: string; linkText?: string };
  /** why the status badge says what it says, with the source */
  statusNote: string;
  /** facts not found in harax's own documents: TODO(verify) */
  verify?: string[];
}
