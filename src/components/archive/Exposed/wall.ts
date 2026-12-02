/**
 * Pure wall geometry for the Exposed page (Requirements 17.5, 17.6; dark redesign 9).
 * Coordinates are percent of the wall box. No React, no DOM.
 */

import { HUB_HEIGHT, type WallPin } from '../../../content/archive/exposed';

export interface WallPoint {
  readonly x: number;
  readonly y: number;
}

/** Vertical offset of the red pin below a card's top edge, percent of the wall box. */
const PIN_OFFSET_Y = 1.4;

/** How far below the hub card's bottom edge the knot sits, percent of the wall box. */
const KNOT_CLEARANCE_Y = 3;

/** Where a card's red pin sits: horizontally centred on the card, just below its top edge. */
export function pinPoint(pin: WallPin): WallPoint {
  return { x: pin.l + pin.w / 2, y: pin.t + PIN_OFFSET_Y };
}

/** Centre of the hub card: where every thread ends. */
export function hubPoint(hub: WallPin): WallPoint {
  return { x: hub.l + hub.w / 2, y: hub.t + HUB_HEIGHT / 2 };
}

function pointAtY(from: WallPoint, to: WallPoint, y: number): WallPoint {
  const f = to.y === from.y ? 0 : (y - from.y) / (to.y - from.y);
  return { x: from.x + (to.x - from.x) * f, y };
}

/**
 * The Thread_Knot: just below the hub card, midway between the points where the
 * threads from the two given pins (1984 and 2009) leave the card's bottom edge.
 */
export function knotPoint(hub: WallPin, a: WallPin, b: WallPin): WallPoint {
  const centre = hubPoint(hub);
  const y = hub.t + HUB_HEIGHT + KNOT_CLEARANCE_Y;
  const pa = pointAtY(centre, pinPoint(a), y);
  const pb = pointAtY(centre, pinPoint(b), y);
  return { x: (pa.x + pb.x) / 2, y };
}
