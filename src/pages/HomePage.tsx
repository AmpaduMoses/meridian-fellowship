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
import { MemberCounter } from '../components/MemberCounter/MemberCounter';
import { About } from '../components/About/About';
import { Gatherings } from '../components/Gatherings/Gatherings';
import { Shepherds } from '../components/Shepherds/Shepherds';
import { WindowSection } from '../components/WindowSection/WindowSection';
import { Testimonials } from '../components/Testimonials/Testimonials';
import { MarthaNote } from '../components/MarthaNote/MarthaNote';

export function HomePage(): React.ReactElement {
  return (
    <>
      <Hero />
      <MemberCounter />
      <About />
      <Shepherds />
      <WindowSection />
      <Gatherings />
      <Testimonials />
      <MarthaNote />
    </>
  );
}

export default HomePage;
