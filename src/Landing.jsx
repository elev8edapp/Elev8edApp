import React, { useCallback, useEffect, useState } from 'react';
import { Target, TrendingUp, Zap, Apple, Sparkles, ChevronDown } from 'lucide-react';
import { Card, CardContent } from './components/ui/card';
import { Button } from './components/ui/button';
import Reveal from './components/Reveal';
import AndroidIcon from './components/AndroidIcon';
import WaitlistForm from './components/WaitlistForm';
import { readStoredSignup } from './lib/waitlist';

const LOGO_SRC = `${import.meta.env.BASE_URL}favicon.png`;
const HERO_EMAIL_ID = 'waitlist-email';

const FEATURES = [
  {
    icon: Zap,
    title: 'Gamified Progression',
    description:
      'Earn XP, level up, and unlock rewards as you complete self-improvement tasks. Your growth stops feeling like a chore and starts feeling like a game worth playing.'
  },
  {
    icon: Target,
    title: 'Vision-Driven Goals',
    description:
      'Build a personalised vision avatar of the person you want to become, then let every habit you complete pull you a little closer to them.'
  },
  {
    icon: TrendingUp,
    title: 'Habit Tracking',
    description:
      'Track the habits that matter across discipline, health, intellect and more, with streaks and progress you can actually see.'
  }
];

const STEPS = [
  {
    title: 'Set your vision',
    description: 'Describe who you want to become and create the avatar that represents them.'
  },
  {
    title: 'Build your habits',
    description: 'Pick the daily actions that get you there and check them off as you go.'
  },
  {
    title: 'Watch yourself level up',
    description: 'Earn XP with every win, climb levels, and see your vision turn into your reality.'
  }
];

export default function Landing() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [signup, setSignup] = useState(null);

  useEffect(() => {
    // Returning visitors who already signed up skip straight to the confirmation.
    setSignup(readStoredSignup());

    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });

    const timer = setTimeout(() => setIsLoaded(true), 60);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToWaitlist = useCallback(() => {
    const section = document.getElementById('waitlist');
    if (!section) return;

    section.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Drop the cursor straight into the field once the scroll has settled.
    if (!signup) {
      setTimeout(() => document.getElementById(HERO_EMAIL_ID)?.focus({ preventScroll: true }), 600);
    }
  }, [signup]);

  const scrollToFeatures = useCallback(() => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <nav
        className={`fixed top-0 z-50 w-full transform transition-all duration-700 ${
          isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        } ${
          isScrolled
            ? 'border-b border-white/10 bg-black/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="flex items-center gap-2.5">
            <img
              src={LOGO_SRC}
              alt=""
              className="h-9 w-9 rounded-[10px] object-cover ring-1 ring-white/10"
            />
            <span className="font-display text-xl font-bold tracking-tight text-brand">Elev8ed</span>
          </a>

          <Button size="sm" className="rounded-full px-5" onClick={scrollToWaitlist}>
            {signup ? "You're on the list" : 'Join the waitlist'}
          </Button>
        </div>
      </nav>

      {/* ── Hero ───────────────────────────────────────────────────────── */}
      <section
        id="top"
        className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-16 pt-20 sm:px-8 sm:pb-28 sm:pt-24"
      >
        {/* Ambient background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="dot-grid absolute inset-0" />
          <div className="absolute -left-24 top-8 h-[26rem] w-[26rem] animate-pulse-glow rounded-full bg-[var(--brand-green-glow)] blur-[110px]" />
          <div className="absolute -right-20 bottom-0 h-[30rem] w-[30rem] animate-float rounded-full bg-emerald-500/10 blur-[120px]" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-black" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
          <div
            className={`transform transition-all duration-1000 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            {/* Status pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[13px] font-medium text-white/70 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
              </span>
              In development &mdash; iOS &amp; Android
            </div>

            <h1 className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="text-gradient">Elevate Your</span>
              <br />
              <span className="text-brand">Potential</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/60 sm:mt-5 sm:text-lg">
              Elev8ed turns self-improvement into a game. Master the habits that matter, earn XP for
              every win, and grow into the person you&rsquo;ve been meaning to become.
            </p>
          </div>

          {/* Signup */}
          <div
            id="waitlist"
            className={`mx-auto mt-7 max-w-md scroll-mt-28 transform transition-all duration-1000 ${
              isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: '160ms' }}
          >
            <WaitlistForm
              signup={signup}
              onJoined={setSignup}
              emailInputId={HERO_EMAIL_ID}
            />
          </div>
        </div>

        {/* Tells visitors there is more below, and takes them there. */}
        <button
          type="button"
          onClick={scrollToFeatures}
          className="group absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 rounded-full px-4 py-2 text-white/45 transition-colors duration-200 hover:text-white/90 sm:flex"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.18em]">
            See what&rsquo;s inside
          </span>
          <ChevronDown className="h-4 w-4 animate-nudge text-brand" aria-hidden="true" />
        </button>
      </section>

      {/* ── Features ───────────────────────────────────────────────────── */}
      <section id="features" className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              <span className="text-gradient">Why </span>
              <span className="text-brand">Elev8ed?</span>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/55">
              Every feature is built around one idea: make becoming better than yesterday something
              you actually look forward to.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Reveal key={feature.title} delay={index * 120}>
                  <Card className="group h-full transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-brand-lg">
                    <CardContent className="p-7 pt-7">
                      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-7 w-7 text-black" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-white/55">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How it works ───────────────────────────────────────────────── */}
      <section className="relative px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              <span className="text-gradient">How it </span>
              <span className="text-brand">works</span>
            </h2>
          </Reveal>

          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Reveal as="li" key={step.title} delay={index * 120} className="relative">
                <div className="mb-5 flex items-center gap-4">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-brand/30 bg-brand/10 font-display text-lg font-bold text-brand">
                    {index + 1}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-brand/40 to-transparent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">{step.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Closing call to action ─────────────────────────────────────── */}
      <section className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--brand-green-glow-soft)] to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-xl text-center">
          <Reveal>
            <Sparkles className="mx-auto mb-6 h-8 w-8 text-brand" aria-hidden="true" />
            <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              <span className="text-gradient">Be first through </span>
              <span className="text-brand">the door</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-white/55">
              We&rsquo;re building Elev8ed right now. Leave your email and we&rsquo;ll send your
              invite the moment the beta is ready for your device.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-10">
            <WaitlistForm signup={signup} onJoined={setSignup} />
          </Reveal>

          <Reveal
            delay={220}
            className="mt-10 flex items-center justify-center gap-7 text-sm text-white/45"
          >
            <span className="flex items-center gap-2">
              <Apple className="h-4 w-4" aria-hidden="true" />
              iOS
            </span>
            <span className="h-4 w-px bg-white/15" aria-hidden="true" />
            <span className="flex items-center gap-2">
              <AndroidIcon className="h-4 w-4" />
              Android
            </span>
          </Reveal>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={LOGO_SRC}
              alt=""
              className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/10"
            />
            <span className="font-display text-lg font-bold tracking-tight text-brand">Elev8ed</span>
          </div>
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Elev8ed. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
