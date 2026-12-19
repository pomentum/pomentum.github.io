// harax's use cases, in the order of the gallery. A new use case: a diagram file, a words file, and a line in each list below.
import type { UseCaseMeta, UseCaseText } from "./types";
import { oneLockedRoom } from "./diagrams/one-locked-room";
import { personOwn } from "./diagrams/person-own";
import { trickedAnyway } from "./diagrams/tricked-anyway";
import { oneLockedRoom as oneLockedRoomEn } from "./en/one-locked-room";
import { personOwn as personOwnEn } from "./en/person-own";
import { trickedAnyway as trickedAnywayEn } from "./en/tricked-anyway";

export const useCases: UseCaseMeta[] = [oneLockedRoom, personOwn, trickedAnyway];

export const textEn: Record<string, UseCaseText> = {
  "one-locked-room": oneLockedRoomEn,
  "person-own": personOwnEn,
  "tricked-anyway": trickedAnywayEn,
};

/** Five ideas behind every use case, and the use cases that show each best (How it works). */
export const ideas = [
  { part: "network", best: ["one-locked-room"] },
  { part: "door", best: ["one-locked-room", "tricked-anyway"] },
  { part: "person", best: ["person-own"] },
  { part: "guard", best: ["person-own"] },
  { part: "canary", best: ["tricked-anyway"] },
] as const;

export const otherParts = ["taskkey", "pool", "proxy", "runtime", "a2a", "witness"] as const;
