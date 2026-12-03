import { act, render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { MemberCounter } from './MemberCounter';

describe('MemberCounter', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('shows 114,203 when no name is stored', () => {
    render(<MemberCounter />);
    expect(screen.getByText('114,203')).toBeInTheDocument();
    expect(screen.getByText('Members welcomed since 1906')).toBeInTheDocument();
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

  it('hides the decoration from assistive technology', () => {
    const { container } = render(<MemberCounter />);
    expect(container.querySelectorAll('.member-counter__tracery[aria-hidden="true"]')).toHaveLength(2);
    expect(container.querySelector('.member-counter__emblem')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('Est. 6 June 1906')).toHaveAttribute('aria-hidden', 'true');
  });
});

describe('MemberCounter count-up', () => {
  let trigger: (() => void) | undefined;

  beforeEach(() => {
    window.sessionStorage.clear();
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance'] });
    class FakeObserver {
      private readonly callback: IntersectionObserverCallback;
      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback;
        trigger = () =>
          this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
      }
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
    }
    vi.stubGlobal('IntersectionObserver', FakeObserver);
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    trigger = undefined;
  });

  it('starts at 114,000 and counts up to 114,203 once scrolled into view', () => {
    render(<MemberCounter />);
    expect(screen.getByText('114,000')).toBeInTheDocument();
    act(() => trigger?.());
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('114,203')).toBeInTheDocument();
  });

  it('counts up to 114,204 for a joined player', () => {
    window.sessionStorage.setItem('meridian.fullName', 'Ada Lovelace');
    render(<MemberCounter />);
    act(() => trigger?.());
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('114,204')).toBeInTheDocument();
  });
});
