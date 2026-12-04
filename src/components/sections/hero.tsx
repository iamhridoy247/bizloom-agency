"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

type Plan = 7 | 14;

const timelines: Record<Plan, { days: string; title: string }[]> = {
  7: [
    { days: "Day 1-2", title: "Strategy & brand" },
    { days: "Day 3-5", title: "Design & build" },
    { days: "Day 6", title: "SEO, GEO & video setup" },
    { days: "Day 7", title: "Launch" },
  ],
  14: [
    { days: "Day 1-3", title: "Strategy, brand & content" },
    { days: "Day 4-9", title: "Design & build" },
    { days: "Day 10-12", title: "SEO, GEO & video setup" },
    { days: "Day 13-14", title: "Test & launch" },
  ],
};

const included = ["SEO", "GEO (AI search)", "Video SEO"];

export default function Hero() {
  const [plan, setPlan] = useState<Plan>(7);
  const steps = timelines[plan];

  return (
    <section className="hero-grid relative overflow-hidden px-4 pb-20 pt-32 md:px-8 md:pt-4 lg:px-12">
      <div className="ambient-glow ambient-glow-cyan" />
      <div className="ambient-glow ambient-glow-purple" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left: promise + action */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 flex w-fit items-center gap-2 border border-cyan-300/20 bg-cyan-300/[0.05] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00f2fe]" />{" "}
            Now booking new launches
          </div>

          <h1 className="max-w-3xl font-grotesk text-[clamp(3.1rem,7vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-white">
            Your business, live in{" "}
            <span className="gradient-text whitespace-nowrap">7 days.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
            We build your brand and website in 7 or 14 days, then get you found
            on Google, in AI answers and in video search.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300">
            <a
              href="#contact"
              className="gradient-button inline-flex items-center gap-3 px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#061018] transition-transform hover:scale-105"
            >
              Book a launch call <ArrowRight size={15} />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-[#00f2fe]"
            >
              See how it works <ArrowRight size={15} />
            </a>
          </div>
          <div className="flex mt-2 flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.14em] text-slate-500">
            <span className="flex items-center gap-2">
              <Check size={13} className="text-[#00f2fe]" /> Fixed scope
            </span>
            <span className="flex items-center gap-2">
              <Check size={13} className="text-[#00f2fe]" /> Fixed deadline
            </span>
            <span className="flex items-center gap-2">
              <Check size={13} className="text-[#00f2fe]" /> Human-led, always
            </span>
          </div>
        </motion.div>

        {/* Right: one focused card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="audit-shell"
        >
          <div className="audit-card relative overflow-hidden border border-white/10 bg-[#121824]/90 shadow-2xl backdrop-blur-md">
            {/* Browser bar: shows the outcome at a glance */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#0a0d14]/80 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <span className="truncate rounded border border-white/10 bg-[#121824] px-3 py-1 font-mono text-[11px] text-slate-400">
                  yourbusiness.com
                </span>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#a8ff78]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#a8ff78]" />{" "}
                Live on day {plan}
              </span>
            </div>

            <div className="p-5 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#00f2fe]">
                    Your launch plan
                  </p>
                  <h2 className="mt-1 font-grotesk text-xl font-bold text-white">
                    {plan}-day launch
                  </h2>
                </div>
                <div
                  className="flex rounded border border-white/10 bg-[#0a0d14] p-1 text-[9px] font-bold uppercase tracking-[0.1em]"
                  role="group"
                  aria-label="Launch length"
                >
                  {([7, 14] as Plan[]).map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={plan === value}
                      onClick={() => setPlan(value)}
                      className={`px-3 py-2 transition-colors ${plan === value ? "bg-cyan-300/15 text-cyan-200" : "text-slate-500 hover:text-slate-300"}`}
                    >
                      {value} days
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  <span>Day 1</span>
                  <span>Live</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={plan}
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#00f2fe] to-[#4facfe]"
                  />
                </div>
              </div>

              {/* Steps: one line each */}
              <ol className="mt-4">
                {steps.map((step, index) => (
                  <motion.li
                    key={`${plan}-${step.days}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07, duration: 0.3 }}
                    className="flex items-center justify-between gap-4 border-b border-white/5 py-3 last:border-0"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#00f2fe]/40 bg-[#00f2fe]/10 text-[10px] font-bold text-[#00f2fe]">
                        {index + 1}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {step.title}
                      </span>
                    </span>
                    <span className="shrink-0 font-mono text-xs text-slate-400">
                      {step.days}
                    </span>
                  </motion.li>
                ))}
              </ol>

              {/* Included */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5">
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
                  Included
                </span>
                {included.map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-1.5 text-xs font-semibold text-slate-200"
                  >
                    <Check size={13} className="text-[#00f2fe]" /> {item}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-[11px] leading-5 text-slate-500">
                The clock starts once we have your logo, content and key
                details.
              </p>
            </div>
          </div>
          <a
            href="#services"
            className="group mt-1 flex items-center justify-between gap-4 bg-[#0a0d14]/60 px-5 py-4 text-sm transition-colors hover:border-[#00f2fe]/50"
          >
            <span className="text-slate-400">
              Already have a website?{" "}
              <span className="font-semibold text-white">
                Get SEO, GEO or video SEO on its own.
              </span>
            </span>
            <ArrowRight
              size={16}
              className="shrink-0 text-[#00f2fe] transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
