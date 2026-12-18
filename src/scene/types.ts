/** The public scripting API: the scene builder `s` and the actor handles it returns. */
import type { Slot } from '../core/palette';
import type { ArtRegistry, Dir, Town } from '../core/types';
import type { Tile } from '../world/grid';
import type { Body, Pt } from './timeline';
import type { Room } from './locations';
import type { InteractionActor, InteractionBuilder, InteractionOptions } from './interactions';
import type { GraphicsBuilder } from './graphics';

/** Internal hooks shared by scene features. Every feature uses the same script clock and actor registry. */
export interface FeatureContext {
  art: ArtRegistry;
  now(): number;
  advance(d: number): number;
  beat(start: number, end: number, what: string, actor?: string): void;
  scene(): SceneBuilder;
  actorId(actor: ActorHandle, what: string): string;
  handle(id: string): ActorHandle;
  body(id: string, t: number): Body;
  /** Body at start and each change of location or visibility before end. */
  bodyChanges(id: string, start: number, end: number): Body[];
  touch(id: string, t: number): void;
  loc(room: Room): Town;
  spot(target: string | [number, number], what: string, tileRoom: Room): { room: Room; tile: Tile };
  /** Tile anchors get their point and room after camera calls settle, before feature settlement. */
  labelKey(target: Target, what: string): { actor?: string; at?: Pt; room?: string };
}

/**
 * Where something should go: a place name (`'cafe.door'`), a tile `[tx, ty]`,
 * or an actor handle (meaning "next to that actor" for walking, "on them" for the camera).
 * A place inside a room is named `'<building>:<place>'`, e.g. `'bakery:counter.front'`.
 * A tile is a tile of the location the actor is in (for walking, wandering and teleporting),
 * or of the location the camera shows (for the camera and labels).
 */
export type Target = string | [number, number] | ActorHandle;

/** Options for `scene()`. */
export interface SceneOpts {
  title: string;
  town: Town;
  /** Starting hour, 0-24. Default 12 (noon). */
  timeOfDay?: number;
  /** Seed for everything random (wandering). Default 1. */
  seed?: number | string;
  /** Art registry used to validate characters, poses and emotes. Default: the built-in art. */
  art?: ArtRegistry;
}

/** Options for `s.actor()`. */
export interface ActorOpts extends InteractionOptions {
  at: Target;
  facing?: Dir;
  /** Defaults to the character id. Required when the same character appears twice. */
  id?: string;
  /** Start off the map, e.g. to `exit` a building later. */
  hidden?: boolean;
  /** For a tile `at`: the room it is a tile of, by building id. Default: outside. */
  inside?: string;
}

/** Options for `say`, `think` and `shout`. */
export interface SayOpts {
  /** Seconds the full text stays up after typing. Default: from the text length. */
  hold?: number;
  /** Play the character's `talk` pose while typing, if it has one. Default true. */
  gesture?: boolean;
}

/** A person in the scene. Every call is scheduled at the script's current time. */
export interface ActorHandle extends InteractionActor {
  readonly id: string;
  readonly character: string;
  /**
   * Walk along a path that avoids solid tiles. Walking to an actor stops next to them, facing them.
   * `speed` is in tiles per second (default 2.5); `duration` instead makes the walk take exactly
   * that many seconds along the same path, at whatever speed that needs. Give one or neither.
   */
  walkTo(target: Target, opts?: { speed?: number; duration?: number }): void;
  /** Turn to a direction or towards another actor, who must be in the same location. */
  face(dir: Dir | ActorHandle): void;
  /**
   * Speech bubble with a typewriter reveal, held long enough to read. A standing character
   * with a `talk` pose gestures while the text types out; `gesture: false` turns that off.
   */
  say(text: string, opts?: SayOpts): void;
  /** Thought bubble. */
  think(text: string, opts?: SayOpts): void;
  /** Shouted bubble. */
  shout(text: string, opts?: SayOpts): void;
  /**
   * Sit on one of a prop's seats (default: its first). Walks to the prop's place named like
   * the seat, or else the nearest free tile beside the prop, then sits until the next move
   * or pose, which first steps back to that tile. Talking, emotes and turning keep them seated.
   */
  sitOn(prop: string, seat?: string, opts?: { hold?: number; speed?: number }): void;
  /** Icon above the head, by emote name. */
  emote(name: string, opts?: { hold?: number }): void;
  /** Play one of the character's extra poses, then return to idle. */
  pose(name: string, opts?: { hold?: number }): void;
  /**
   * Walk to a prop's `door` place and go in. When the building has a room, the actor is then
   * inside it, on the room's `door` place facing up; otherwise they are hidden.
   */
  enter(prop: string, opts?: { speed?: number }): void;
  /**
   * Come out of a building's door, facing down, over 0.3 s:
   * - from inside that building's room: walk to the room's `door` place, then go through;
   * - from inside another room: fade out where they are and fade in at this building's door
   *   (in at one door, out of another);
   * - from outside: appear at the door and fade in.
   */
  exit(prop: string, opts?: { speed?: number }): void;
  /** Remove from the map. */
  hide(): void;
  /** Return to the map where the actor was. */
  show(): void;
  /** Move instantly. */
  teleport(target: Target): void;
}

/** Camera calls. Targets that are actors are tracked while the camera moves to them. */
export interface CameraBuilder {
  /**
   * Jump to a target. Zoom is an integer: 1 shows the whole frame, 2 is closer.
   * A place in a room, or an actor who is inside at that moment, shows that room.
   */
  cut(target: Target, opts?: { zoom?: number }): void;
  /**
   * Cut to a room, framed on its centre. The default zoom is the largest at which the whole
   * room fits the frame.
   */
  inside(building: string, opts?: { zoom?: number }): void;
  /**
   * Cut back to the town. With no target: to where the camera last was outside, at the zoom it
   * had there (the opening view if it never was). With a target: to that place, tile or actor
   * outside; a tile is always a tile of the town, and a place or actor in a room is an error.
   */
  outside(target?: Target, opts?: { zoom?: number }): void;
  /** Glide to a target with ease-in-out. A zoom change happens halfway. It cannot leave the location shown: cut instead. */
  pan(target: Target, opts?: { duration?: number; zoom?: number }): void;
  /**
   * Keep an actor centred until the next camera call, or `follow(null)` to stop where it is.
   * It shows the location the actor is in when it starts. While they are in another location
   * it holds where they left it, and it follows them again when they come back.
   */
  follow(actor: ActorHandle | null): void;
}

/** The `s` passed to a scene script. */
export interface SceneBuilder extends InteractionBuilder, GraphicsBuilder {
  /** The script clock: seconds at which the next call starts. */
  readonly now: number;
  /** Put a townsperson on the map. */
  actor(character: string, opts: ActorOpts): ActorHandle;
  /** Let time pass. */
  wait(seconds: number): void;
  /** Start every call inside at the same moment; ends when the longest ends. */
  together(fn: () => void): void;
  /** Chain calls one after another (the default), for use inside `together`. */
  sequence(fn: () => void): void;
  /** Full-frame title card that fades in, holds, and fades out. */
  title(text: string, subtitle?: string, opts?: { hold?: number }): void;
  /** Narration at the bottom. Stays until replaced or cleared, or for `hold` seconds. */
  caption(text: string, opts?: { hold?: number }): void;
  clearCaption(): void;
  readonly camera: CameraBuilder;
  /** Set the hour (0-24), or animate to it over `duration` seconds. */
  timeOfDay(hour: number, opts?: { duration?: number }): void;
  /** Tag above an actor, or at a place or tile. */
  label(target: Target, text: string): void;
  unlabel(target: Target): void;
  /** Dotted line that grows from a to b, holds, then goes. */
  link(a: ActorHandle, b: ActorHandle, opts?: { hold?: number; slot?: Slot }): void;
  /** Highlight ring under an actor. */
  ring(actor: ActorHandle, opts?: { hold?: number; slot?: Slot }): void;
  /** Dim everything except these actors. */
  focus(actors: ActorHandle | ActorHandle[], opts?: { duration?: number }): void;
  unfocus(opts?: { duration?: number }): void;
  /** Fade from ink. */
  fadeIn(seconds?: number): void;
  /** Fade to ink. */
  fadeOut(seconds?: number): void;
  /** Background life: the actor strolls near a place until its next instruction. */
  wander(actor: ActorHandle, opts: { around: Target; radius?: number; seed?: number | string; speed?: number }): void;
}
