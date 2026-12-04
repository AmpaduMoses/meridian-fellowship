import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { memberCounterContent as content } from '../../content/memberCounter';
import { MEMBER_ROLL } from '../../content/joinHooks';
import { safeSession } from '../../features/storage/safeStorage';
import { readStoredFullName } from '../../features/archive/playerName';
import { Logo } from '../Logo/Logo';
import './MemberCounter.css';

type Phase = 'waiting' | 'running' | 'done';

const ROLL_FLAG = 'meridian.memberRollDone';

/** Mirrored Gothic tracery: a pointed almond arch ending in a trefoil. Decoration only. */
function Tracery({ side }: { side: 'left' | 'right' }): React.ReactElement {
  return (
    <svg
      className={`member-counter__tracery member-counter__tracery--${side}`}
      viewBox="0 0 160 60"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M158 30 H72" />
        <path d="M158 30 C126 6 100 6 74 30 C100 54 126 54 158 30" />
        <path d="M150 30 C128 15 108 15 90 30 C108 45 128 45 150 30" opacity="0.6" />
        <circle cx="60" cy="30" r="6" />
        <circle cx="47" cy="21" r="5" />
        <circle cx="47" cy="39" r="5" />
        <path d="M36 30 H8" />
        <path d="M8 30 C 8 22 14 18 20 22" />
        <path d="M8 30 C 8 38 14 42 20 38" />
      </g>
    </svg>
  );
}

export function MemberCounter(): React.ReactElement {
  const joined = (() => {
    try {
      return Boolean(readStoredFullName());
    } catch {
      return false;
    }
  })();
  const target = joined ? content.joinedCount : content.baseCount;

  const reduceMotion = useReducedMotion() ?? false;
  const hasObserver = typeof IntersectionObserver !== 'undefined';
  // The joined count keeps its original count-up. The unjoined count is rolled separately below.
  const canAnimate = joined && !reduceMotion && hasObserver;
  const rootRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>('waiting');
  const [current, setCurrent] = useState<number>(content.startCount);
  const [rolled, setRolled] = useState<boolean>(() => !joined && safeSession.get(ROLL_FLAG) === '1');
  const [showNote, setShowNote] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!canAnimate || !root) return undefined;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setPhase('running');
        const started = performance.now();
        const step = (now: number) => {
          const progress = Math.min(1, (now - started) / content.countUpMs);
          // Ease out so the last few numbers arrive slowly.
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(content.startCount + (target - content.startCount) * eased));
          if (progress < 1) frame = window.requestAnimationFrame(step);
          else setPhase('done');
        };
        frame = window.requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, [canAnimate, target]);

  // Members_Banner roll: 114,202 becomes 114,203 after 12s in view, once per visit.
  useEffect(() => {
    const root = rootRef.current;
    if (joined || rolled || !hasObserver || !root) return undefined;
    let timer: number | undefined;
    const clear = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        if (!visible) {
          clear();
          return;
        }
        if (timer !== undefined) return;
        timer = window.setTimeout(() => {
          timer = undefined;
          observer.disconnect();
          safeSession.set(ROLL_FLAG, '1');
          setRolled(true);
          setShowNote(true);
        }, MEMBER_ROLL.inViewDelayMs);
      },
      { threshold: 0.4 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      clear();
    };
  }, [joined, rolled, hasObserver]);

  useEffect(() => {
    if (!showNote) return undefined;
    const timer = window.setTimeout(() => setShowNote(false), MEMBER_ROLL.noteVisibleMs);
    return () => window.clearTimeout(timer);
  }, [showNote]);
  const shown = joined
    ? !canAnimate || phase === 'done'
      ? target
      : phase === 'running'
        ? current
        : content.startCount
    : rolled
      ? MEMBER_ROLL.endCount
      : MEMBER_ROLL.startCount;

  return (
    <section id="members" ref={rootRef} className="member-counter" aria-label="Membership">
      <div className="member-counter__inner">
        <Tracery side="left" />
        <div className="member-counter__center">
          <Logo size={30} color="#B8954A" aria-hidden="true" className="member-counter__emblem" />
          <p className="member-counter__est">{content.established}</p>
          <span className="member-counter__rule" aria-hidden="true">
            <span className="member-counter__rule-dot" />
          </span>
          <p className="member-counter__row">
            <span
              key={shown}
              className={`member-counter__number${!joined && rolled && showNote && !reduceMotion ? ' member-counter__number--roll' : ''}`}
            >
              {shown.toLocaleString('en-US')}
            </span>
            <span className="member-counter__label">{content.label}</span>
          </p>
          <p className="member-counter__note" role="status" aria-live="polite">
            {showNote ? content.rollNote : ''}
          </p>
        </div>
        <Tracery side="right" />
      </div>
    </section>
  );
}

export default MemberCounter;
