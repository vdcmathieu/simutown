/**
 * Interior art: what a room is made of. Floors, walls and the dark outside of a room are
 * terrain; furniture, windows, lamps, rugs and doormats are props.
 *
 * A room is an ASCII map: a rectangle of wall and floor in a field of `ink`. The back
 * wall is two rows, `wall-<look>` over `wall-<look>-base`; the ink draws the wooden cap
 * around the room's edge. Wall pieces (windows, pictures, the clock, shelves, the menu
 * board, the wall lamp) have no footprint and stand on the base row of the wall. See
 * "Interiors" in docs/STYLE.md and "A room" in docs/making-art.md.
 *
 * The first kit furnishes a home, a bakery, a cafe, a shop, a school, a post office and a
 * hall. The expansion adds three floors and three wall looks (more-grounds.ts) and the
 * furniture of a surgery, a smithy, a barn, an inn, a kitchen, a nursery and a fish shop,
 * plus the soft furniture in four more colours (variants.ts). The office pack (office/)
 * furnishes an open-plan floor, cubicles, a meeting room, a lobby, a break room, a server
 * room and a workshop floor.
 */
import type { PropDef, TerrainDef } from '../../core/types';
import { barnProps } from './barn';
import { civicProps } from './civic';
import { clinicProps } from './clinic';
import { marketProps } from './fishshop';
import { interiorTerrain as grounds } from './grounds';
import { homeProps } from './home';
import { innProps } from './inn';
import { kitchenProps } from './kitchen';
import { livingProps } from './living';
import { moreTerrain } from './more-grounds';
import { nurseryProps } from './nursery';
import { officeProps, officeTerrain } from './office';
import { shellProps } from './shell';
import { shopProps } from './shops';
import { smithyProps } from './smithy';
import { variantProps } from './variants';

/** The grounds of a room: floors, wall faces, and the ink outside the walls. */
export const interiorTerrain: Record<string, TerrainDef> = { ...grounds, ...moreTerrain, ...officeTerrain };

/** What stands in a room: furniture, windows, lamps, rugs, doormats. */
export const interiorProps: Record<string, PropDef> = {
  ...shellProps,
  ...homeProps,
  ...livingProps,
  ...shopProps,
  ...civicProps,
  ...clinicProps,
  ...smithyProps,
  ...barnProps,
  ...innProps,
  ...kitchenProps,
  ...nurseryProps,
  ...marketProps,
  ...variantProps,
  ...officeProps,
};
