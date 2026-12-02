import { render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import { MemberCounter } from './MemberCounter';

describe('MemberCounter', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('shows 114,203 when no name is stored', () => {
    render(<MemberCounter />);
    expect(screen.getByText('114,203')).toBeInTheDocument();
    expect(screen.getByText('members welcomed since 1906')).toBeInTheDocument();
  });

  it('shows 114,204 when a name is stored', () => {
    window.sessionStorage.setItem('meridian.playerName', 'Ada');
    render(<MemberCounter />);
    expect(screen.getByText('114,204')).toBeInTheDocument();
  });

  it('also honours meridian.fullName', () => {
    window.sessionStorage.setItem('meridian.fullName', 'Ada Lovelace');
    render(<MemberCounter />);
    expect(screen.getByText('114,204')).toBeInTheDocument();
  });
});
