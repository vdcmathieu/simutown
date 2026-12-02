/**
 * The industrial pack: a works at the edge of town on a clear day.
 */
import type { Slot } from '../../core/palette';
import type { PropDef, TerrainDef } from '../../core/types';
import { shedProps } from './buildings';
import { storageTank, waterTower } from './tanks';

/** The props of the industrial pack. */
export const industrialProps: Record<string, PropDef> = {
  ...shedProps,
  'storage-tank': storageTank('storage-tank', 'yellow'),
  'water-tower': waterTower('water-tower'),
};

/** The grounds of the industrial pack. */
export const industrialTerrain: Record<string, TerrainDef> = {};

/** What the pack's props stand on, on the contact sheet: yard concrete. */
export const sheetBg: Slot = 'steel.4';
