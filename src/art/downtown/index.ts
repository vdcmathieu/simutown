/**
 * The downtown pack: the business district on a bright weekday morning.
 */
import type { Slot } from '../../core/palette';
import type { PropDef, TerrainDef } from '../../core/types';
import { bank, brickOffice, canteen, officeBlock, studio, tower, towerStepped } from './offices';

/** What the pack's props stand on, on the contact sheet. */
export const sheetBg: Slot = 'steel.4';

/** The props of the downtown pack. */
export const downtownProps: Record<string, PropDef> = {
  tower,
  'tower-stepped': towerStepped,
  'office-block': officeBlock,
  studio,
  'brick-office': brickOffice,
  bank,
  canteen,
};

/** The grounds of the downtown pack. */
export const downtownTerrain: Record<string, TerrainDef> = {};
