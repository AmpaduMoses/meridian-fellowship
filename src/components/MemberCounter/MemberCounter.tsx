import React, { useState } from 'react';
import { memberCounterContent } from '../../content/memberCounter';
import { readStoredFullName } from '../../features/archive/playerName';
import './MemberCounter.css';

export function MemberCounter(): React.ReactElement {
  const [count] = useState<number>(() => {
    try {
      return memberCounterContent.baseCount + (readStoredFullName() ? 1 : 0);
    } catch {
      return memberCounterContent.baseCount;
    }
  });

  return (
    <section className="member-counter" aria-label="Membership">
      <p className="member-counter__line">
        <span className="member-counter__number">{count.toLocaleString('en-US')}</span>{' '}
        <span className="member-counter__suffix label-caps">{memberCounterContent.suffix}</span>
      </p>
    </section>
  );
}

export default MemberCounter;
