/**
 * Pure wall geometry for the Exposed page (Requirements 17.5, 17.6).
 * Coordinates are percent of the wall box. No React, no DOM.
 */

import type { WallPin } from '../../../content/archive/exposed';

export interface WallPoint {
  readonly x: number;
  readonly y: number;
}

/** Vertical offset of the red pin below a card's top edge, percent of the wall box. */
const PIN_OFFSET_Y = 1.4;

/** Where a card's red pin sits: horizontally centred on the card, just below its top edge. */
export function pinPoint(pin: WallPin): WallPoint {
  return { x: pin.l + pin.w / 2, y: pin.t + PIN_OFFSET_Y };
}

/** Midpoint of the thread between two pins; the Thread_Knot sits here (1984 to 2009). */
export function knotPoint(from: WallPin, to: WallPin): WallPoint {
  const a = pinPoint(from);
  const b = pinPoint(to);
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
