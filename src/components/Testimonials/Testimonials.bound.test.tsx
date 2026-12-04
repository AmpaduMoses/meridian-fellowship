/**
 * Regression: the hand-built bound testimonial stays untouched (Requirements 14.1, 14.2, 15.36).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { Testimonials } from './Testimonials';
import { boundContent } from '../../content/signup';
import { FULL_NAME_STORAGE_KEY, PLAYER_NAME_STORAGE_KEY, BOUND_STORAGE_KEY } from '../../features/registration/storage';

describe('Testimonials bound state', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    window.sessionStorage.setItem(FULL_NAME_STORAGE_KEY, 'Grace Adjei');
    window.sessionStorage.setItem(PLAYER_NAME_STORAGE_KEY, 'Grace');
    window.sessionStorage.setItem(BOUND_STORAGE_KEY, 'true');
  });

  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
  });

  it('renders the saved-seat photo, place card name, bio line and bound hook', () => {
    const { container } = render(<Testimonials />);

    const card = container.querySelector('.testimonials__card--bound');
    expect(card).not.toBeNull();

    const photo = card?.querySelector('img.testimonials__photo');
    expect(photo?.getAttribute('src')).toBe(boundContent.testimonialPhoto);
    expect(photo?.getAttribute('src')).toContain('testimonial-saved-seat');

    expect(card?.querySelector('.testimonials__seat-name')?.textContent).toBe('Grace');
    expect(card?.querySelector('cite')?.textContent).toBe('Grace A.');

    expect(card?.querySelector('.testimonials__detail')?.textContent).toBe(
      'Came for one evening · member since tonight',
    );
  });

  it('does not render the bound card when not bound', () => {
    window.sessionStorage.removeItem(BOUND_STORAGE_KEY);
    const { container } = render(<Testimonials />);
    expect(container.querySelector('.testimonials__card--bound')).toBeNull();
  });
});

describe('Testimonials source guard', () => {
  const forbidden = [/FailNote/i, /fail-note/i, /highlight/i, /useGlitch/, /GlitchController/, /glitch/i];

  for (const file of ['Testimonials.tsx', 'Testimonials.css']) {
    it(`${file} references no Batch D identifier`, () => {
      const source = readFileSync(join(__dirname, file), 'utf8');
      for (const pattern of forbidden) {
        expect(source, `${file} matches ${String(pattern)}`).not.toMatch(pattern);
      }
    });
  }
});
