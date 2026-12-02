/**
 * More pictures for hanging signs, for the trades of a harbour, a farm and an inn.
 * Each is at most 8 wide and 7 tall, in two or three colours, and never lettering.
 */

/** The icons this file adds to the kit's first eight. */
export type MoreSignIcon = 'fish' | 'anchor' | 'flower' | 'hammer' | 'mug' | 'bed' | 'wheat' | 'boot' | 'heart';

/** Every added icon, for menus and error messages. */
export const MORE_SIGN_ICONS: readonly MoreSignIcon[] = ['fish', 'anchor', 'flower', 'hammer', 'mug', 'bed', 'wheat', 'boot', 'heart'];

/** The added icons as text grids. */
export const MORE_ICONS: Record<MoreSignIcon, string> = {
  // a blue fish swimming left, its tail a shade darker
  fish: `
    .9999..8
    91999988
    99ff9988
    99999988
    .9999..8
  `,
  // a navy anchor: ring, stock, shank, and two arms that curl up to their flukes
  anchor: `
    ...88...
    ..8..8..
    ...88...
    ..8888..
    ...88...
    8..88..8
    88.88.88
    .888888.
  `,
  // a pink bloom with a yellow heart, on a stem with a leaf
  flower: `
    ..***...
    .**q**..
    .*qqq*..
    .**q**..
    ..***.h.
    ...h.hh.
    ...hhh..
  `,
  // a hammer: a steel head on a wooden handle
  hammer: `
    .33332..
    3222221.
    3222221.
    .111vv..
    ....vvv.
    .....vvv
    ......vv
  `,
  // a tankard of ale with a head of foam
  mug: `
    .44444..
    4555554.
    pqqqqpp.
    pqqqqp.p
    pqqqqp.p
    pqqqqpp.
    .oooo...
  `,
  // a bed from the side: headboard, pillow, a red blanket
  bed: `
    v.......
    v.......
    v44....v
    v55yyyyv
    vyyyyyxv
    vvvvvvvv
    u......u
  `,
  // an ear of wheat on its stalk
  wheat: `
    ...p....
    .p.p.p..
    ..ppp...
    .p.p.p..
    ..ppp...
    ...o....
    ...o....
  `,
  // a leather boot
  boot: `
    .wvv....
    .wvv....
    .wvv....
    .wvvv...
    .wvvvvv.
    .vvvvvvv
    .uuuuuuu
  `,
  // a red heart, for a surgery
  heart: `
    .yy..yy.
    yzyyyyyy
    yyyyyyyy
    .yyyyyy.
    ..yyyy..
    ...yy...
  `,
};
