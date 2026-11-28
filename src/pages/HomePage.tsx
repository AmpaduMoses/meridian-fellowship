/**
 * HomePage — The Meridian Fellowship
 *
 * Assembles the public-facing homepage in the correct section order:
 * Hero → About → Gatherings → Testimonials.
 *
 * The <main id="main-content"> wrapper is provided by Layout.tsx via
 * <Outlet />, so this component renders a plain fragment.
 *
 * Requirements: 10.2, 12.2
 */

import React from 'react';
import { Hero } from '../components/Hero/Hero';
import { About } from '../components/About/About';
import { Gatherings } from '../components/Gatherings/Gatherings';
import { Testimonials } from '../components/Testimonials/Testimonials';

export function HomePage(): React.ReactElement {
  return (
    <>
      <Hero />
      <About />
      <Gatherings />
      <Testimonials />
    </>
  );
}

export default HomePage;
