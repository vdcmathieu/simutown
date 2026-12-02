/**
 * The office pack: the inside of the offices of a downtown and of the works of an
 * industrial yard. A part of the interior kit: its floors and walls are built like
 * `../grounds.ts`, its furniture like `../home.ts`, and every rule of "Interiors" in
 * docs/STYLE.md holds.
 *
 * An office is as bright as the rooms of the town: pale carpet, light walls, white desk
 * tops, and strong colour on chairs, partitions and machines. Desks are 22 pixels tall
 * with a closed front; partitions are 20, so a head shows over them; screens are seen
 * from behind and carry no picture; charts and boards show shapes, never lettering.
 */
import type { PropDef, TerrainDef } from '../../../core/types';
import { breakProps } from './breakroom';
import { deskProps } from './desks';
import { officeGrounds } from './grounds';
import { lightProps } from './lights';
import { lobbyProps } from './lobby';
import { meetingProps } from './meeting';
import { partitionOpenSides, partitionProps } from './partitions';
import { storageProps } from './storage';
import { techOpenSides, techProps } from './tech';

/** The grounds of an office: two carpets, a vinyl floor and three wall looks. */
export const officeTerrain: Record<string, TerrainDef> = { ...officeGrounds };

/** What stands in an office or on a workshop floor. */
export const officeProps: Record<string, PropDef> = {
  ...deskProps,
  ...partitionProps,
  ...storageProps,
  ...breakProps,
  ...meetingProps,
  ...lobbyProps,
  ...techProps,
  ...lightProps,
};

/** Pieces whose outline is left open on a side, to join the next piece of a run. */
export const openSides: Record<string, ('top' | 'left' | 'right')[]> = { ...partitionOpenSides, ...techOpenSides };
