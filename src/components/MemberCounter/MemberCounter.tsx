import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { memberCounterContent as content } from '../../content/memberCounter';
import { readStoredFullName } from '../../features/archive/playerName';
import { Logo } from '../Logo/Logo';
import './MemberCounter.css';

type Phase = 'waiting' | 'running' | 'done';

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
  const target = (() => {
    try {
      return readStoredFullName() ? content.joinedCount : content.baseCount;
    } catch {
      return content.baseCount;
    }
  })();

  const reduceMotion = useReducedMotion() ?? false;
  const canAnimate = !reduceMotion && typeof IntersectionObserver !== 'undefined';
  const rootRef = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>('waiting');
  const [current, setCurrent] = useState<number>(content.startCount);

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

  const shown = !canAnimate || phase === 'done' ? target : phase === 'running' ? current : content.startCount;

  return (
    <section ref={rootRef} className="member-counter" aria-label="Membership">
      <div className="member-counter__inner">
        <Tracery side="left" />
        <div className="member-counter__center">
          <Logo size={30} color="#B8954A" aria-hidden="true" className="member-counter__emblem" />
          <p className="member-counter__est">{content.established}</p>
          <span className="member-counter__rule" aria-hidden="true">
            <span className="member-counter__rule-dot" />
          </span>
          <p className="member-counter__row">
            <span className="member-counter__number">{shown.toLocaleString('en-US')}</span>
            <span className="member-counter__label">{content.label}</span>
          </p>
        </div>
        <Tracery side="right" />
      </div>
    </section>
  );
}

export default MemberCounter;
