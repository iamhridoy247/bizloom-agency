'use client';

import { useState } from 'react';
import { ArrowRight, Check, Rocket, Search, Bot, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

type Plan = 7 | 14;

const timelines: Record<Plan, { days: string; title: string; detail: string }[]> = {
  7: [
    { days: 'Day 1-2', title: 'Strategy & brand', detail: 'Offer, name, logo, page plan' },
    { days: 'Day 3-5', title: 'Design & build', detail: 'Your site, forms and payments' },
    { days: 'Day 6', title: 'Get-found setup', detail: 'SEO, GEO and video SEO basics' },
    { days: 'Day 7', title: 'Launch', detail: 'Live domain, tested on mobile' },
  ],
  14: [
    { days: 'Day 1-3', title: 'Strategy, brand & content', detail: 'Offer, copy, visuals, page plan' },
    { days: 'Day 4-9', title: 'Design & build', detail: 'Full site, booking, payments, automations' },
    { days: 'Day 10-12', title: 'Get-found setup', detail: 'SEO, GEO, video SEO and tracking' },
    { days: 'Day 13-14', title: 'Test & launch', detail: 'QA, speed checks, live launch' },
  ],
};

const planNotes: Record<Plan, string> = {
  7: 'Best for a focused first launch: one clear offer, a compact site.',
  14: 'Best when you need more pages, more content or extra integrations.',
};

const afterLaunch = [
  { icon: Search, label: 'SEO', note: 'Found on Google' },
  { icon: Bot, label: 'GEO', note: 'Cited in AI answers' },
  { icon: PlayCircle, label: 'Video SEO', note: 'Found in video search' },
];

export default function Hero() {
  const [plan, setPlan] = useState<Plan>(7);
  const steps = timelines[plan];

  return (
    <section className="hero-grid relative overflow-hidden px-4 pb-12 pt-20 md:px-8 md:pt-20 lg:px-12 lg:pt-20">
      <div className="ambient-glow ambient-glow-cyan" />
      <div className="ambient-glow ambient-glow-purple" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="lg:pt-2">
          <div className="mb-2 flex w-fit items-center gap-2 border border-cyan-300/20 bg-cyan-300/[0.05] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00f2fe]" /> Now booking 7 &amp; 14-day launches • Reply in 24h
          </div>

          <h1 className="max-w-3xl font-grotesk text-[clamp(3.1rem,7vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-white">
            Your business, live in <span className="gradient-text whitespace-nowrap">7 days.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
            Stop losing leads to a slow or missing website. We design, build, and launch conversion-focused sites in 7 or 14 days—with Google SEO, AI search (GEO), and video SEO wired in from day one.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
            <a href="#contact" className="gradient-button inline-flex items-center gap-3 px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#061018] transition-transform hover:scale-105">
              Book free 15-min call <ArrowRight size={15} />
            </a>
            <a href="#pricing" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-[#00f2fe]">
              See packages &amp; pricing <ArrowRight size={15} />
            </a>
          </div>

          <p className="mt-5 text-sm text-slate-400">
            Already have a website that isn&apos;t bringing leads?{' '}
            <a href="#services" className="font-semibold text-white underline decoration-[#00f2fe] underline-offset-4">
              Get standalone SEO, GEO or video SEO.
            </a>
          </p>

          <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.14em] text-slate-400">
            <span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> Fixed price &amp; launch date</span>
            <span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> Built to convert &amp; get found</span>
            <span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> 100% yours—zero lock-in</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }}>
          <div className="audit-card relative overflow-hidden border border-white/10 bg-[#121824]/90 p-5 shadow-2xl backdrop-blur-md md:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#00f2fe]">
                  <Rocket size={13} /> Your launch plan
                </div>
                <h2 className="font-grotesk text-xl font-bold text-white">From idea to live, day by day.</h2>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.14em] text-slate-400">Choose your pace</p>
                <p className="mt-1 text-sm font-bold text-white">{plan}-day launch</p>
              </div>
              <div className="flex rounded border border-white/10 bg-[#0a0d14] p-1 text-[9px] font-bold uppercase tracking-[0.1em]" role="group" aria-label="Launch length">
                {([7, 14] as Plan[]).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={plan === value}
                    onClick={() => setPlan(value)}
                    className={`px-3 py-2 transition-colors ${plan === value ? 'bg-cyan-300/15 text-cyan-200' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    {value} days
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-3 text-xs text-slate-400">{planNotes[plan]}</p>

            <ol className="mt-6 space-y-5">
              {steps.map((step, index) => (
                <motion.li
                  key={`${plan}-${step.days}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.35 }}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[10px] font-bold text-[#00f2fe]">{index + 1}</span>
                    {index < steps.length - 1 && <span className="mt-1 w-px flex-1 bg-white/10" />}
                  </div>
                  <div className="pb-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{step.days}</p>
                    <p className="mt-0.5 text-sm font-bold text-white">{step.title}</p>
                    <p className="mt-0.5 text-xs leading-5 text-slate-400">{step.detail}</p>
                  </div>
                </motion.li>
              ))}
            </ol>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Already have a site? Hire us for just one</p>
              <div className="flex flex-wrap gap-2">
                {afterLaunch.map(({ icon: Icon, label, note }) => (
                  <a
                    key={label}
                    href="#services"
                    title={note}
                    className="flex items-center gap-2 border border-white/10 bg-[#0a0d14] px-3 py-2 text-xs font-bold text-white transition-colors hover:border-[#00f2fe]/50 hover:text-[#00f2fe]"
                  >
                    <Icon size={14} className="text-[#00f2fe]" /> {label}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-400">
              Not sure which pace fits?{' '}
              <a href="#contact" className="font-semibold text-white underline decoration-[#00f2fe] underline-offset-4">
                Book a free 15-minute call for a clear quote and timeline.
              </a>
            </p>
            <p className="mt-3 text-[11px] text-slate-400">No obligation. Your timeline starts once we have your details and assets.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}