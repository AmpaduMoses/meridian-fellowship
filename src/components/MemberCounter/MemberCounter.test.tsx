import { act, render, screen } from '@testing-library/react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { MemberCounter } from './MemberCounter';

describe('MemberCounter', () => {
  beforeEach(() => window.sessionStorage.clear());

  it('shows 114,202 when no name is stored', () => {
    render(<MemberCounter />);
    expect(screen.getByText('114,202')).toBeInTheDocument();
    expect(screen.getByText('members welcomed')).toBeInTheDocument();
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
    expect(screen.getByText('Est. 6 June 1906')).toBeInTheDocument();
  });
});

describe('MemberCounter count-up', () => {
  let trigger: (() => void) | undefined;

  beforeEach(() => {
    window.sessionStorage.clear();
    vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame', 'performance', 'setTimeout', 'clearTimeout'] });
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

  it('starts at 114,202 and rolls to 114,203 after 12s in view with a 4s note', () => {
    render(<MemberCounter />);
    expect(screen.getByText('114,202')).toBeInTheDocument();
    act(() => trigger?.());
    act(() => {
      vi.advanceTimersByTime(11900);
    });
    expect(screen.getByText('114,202')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByText('114,203')).toBeInTheDocument();
    expect(screen.getByText('Someone just joined.')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(screen.queryByText('Someone just joined.')).toBeNull();
    expect(screen.getByText('114,203')).toBeInTheDocument();
  });

  it('does not roll again in the same visit', () => {
    window.sessionStorage.setItem('meridian.memberRollDone', '1');
    render(<MemberCounter />);
    expect(screen.getByText('114,203')).toBeInTheDocument();
    expect(screen.queryByText('Someone just joined.')).toBeNull();
  });
  it('counts up to 114,204 for a joined player', () => {
    window.sessionStorage.setItem('meridian.fullName', 'Ada Lovelace');
    render(<MemberCounter />);
    act(() => trigger?.());
    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(screen.getByText('114,204')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(20000);
    });
    expect(screen.getByText('114,204')).toBeInTheDocument();
    expect(screen.queryByText('Someone just joined.')).toBeNull();
  });
});
