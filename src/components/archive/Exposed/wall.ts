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

export interface WallRect {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

/** The card's bounding box, percent of the wall box, grown by `pad` on every side. */
export function cardRect(pin: WallPin, pad = 0): WallRect {
  const h = pin.id === 'sameMan' ? HUB_HEIGHT : pin.h;
  return { left: pin.l - pad, top: pin.t - pad, right: pin.l + pin.w + pad, bottom: pin.t + h + pad };
}

/**
 * True when the straight segment a-b touches or passes through the rectangle
 * (Liang-Barsky clipping). Pure.
 */
export function segmentIntersectsRect(a: WallPoint, b: WallPoint, rect: WallRect): boolean {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const p = [-dx, dx, -dy, dy];
  const q = [a.x - rect.left, rect.right - a.x, a.y - rect.top, rect.bottom - a.y];
  let t0 = 0;
  let t1 = 1;
  for (let i = 0; i < 4; i += 1) {
    if (p[i] === 0) {
      if (q[i] < 0) return false;
    } else {
      const r = q[i] / p[i];
      if (p[i] < 0) {
        if (r > t1) return false;
        if (r > t0) t0 = r;
      } else {
        if (r < t0) return false;
        if (r < t1) t1 = r;
      }
    }
  }
  return true;
}
