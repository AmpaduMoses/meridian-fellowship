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

import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/Hero/Hero';
import { MemberCounter } from '../components/MemberCounter/MemberCounter';
import { About } from '../components/About/About';
import { Gatherings } from '../components/Gatherings/Gatherings';
import { Shepherds } from '../components/Shepherds/Shepherds';
import { WindowSection } from '../components/WindowSection/WindowSection';
import { Testimonials } from '../components/Testimonials/Testimonials';
import { Events } from '../components/Events/Events';
import { HomeVisits } from '../components/HomeVisits/HomeVisits';
import { PrayerHomeCard } from '../components/Prayer/PrayerHomeCard';
import { StayConnected } from '../components/StayConnected/StayConnected';
import { Faq } from '../components/Faq/Faq';
import { FailNote } from '../components/FailNote/FailNote';
import { FinalLine } from '../components/FinalLine/FinalLine';
import { FullscreenHint } from '../components/FullscreenHint/FullscreenHint';
import { useMidnightMode } from '../features/midnight/useMidnightMode';

/** After navigation, scroll to the section named by location.hash (reduced motion: no smooth scroll). */
function useHashScroll(): void {
  const { hash, key } = useLocation();
  useEffect(() => {
    const id = decodeURIComponent(hash.replace(/^#/, ''));
    if (!id) return;
    let tries = 0;
    let timer: number | undefined;
    const attempt = (): void => {
      const el = document.getElementById(id);
      if (el) {
        const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
        el.scrollIntoView?.({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      } else if (tries++ < 20) {
        timer = window.setTimeout(attempt, 50);
      }
    };
    attempt();
    return () => window.clearTimeout(timer);
  }, [hash, key]);
}

/** Marks <body> with data-midnight while Midnight_Mode is on; cleared on leaving the homepage. */
function useMidnightAttribute(): void {
  const midnight = useMidnightMode();
  useEffect(() => {
    if (!midnight) return;
    document.body.setAttribute('data-midnight', 'true');
    return () => document.body.removeAttribute('data-midnight');
  }, [midnight]);
}

export function HomePage(): React.ReactElement {
  useHashScroll();
  useMidnightAttribute();
  return (
    <>
      <Hero />
      <MemberCounter />
      <About />
      <Shepherds />
      <WindowSection />
      <Gatherings />
      <Events />
      <HomeVisits />
      <PrayerHomeCard />
      <Testimonials />
      <StayConnected />
      <Faq />
      <FailNote />
      <FinalLine />
      <FullscreenHint />
    </>
  );
}

export default HomePage;
