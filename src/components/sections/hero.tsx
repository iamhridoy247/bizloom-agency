'use client';

import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Gauge, LockKeyhole, Sparkles, Zap, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const scores = [
  { label: 'Performance', value: 98, color: '#00f2fe' },
  { label: 'Accessibility', value: 100, color: '#a8ff78' },
  { label: 'Best practices', value: 96, color: '#4facfe' },
  { label: 'SEO', value: 100, color: '#d19bff' },
];

function ScoreRing({ label, value, color, delay }: { label: string; value: number; color: string; delay: number }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay, duration: 0.5 }} className="flex flex-col items-center gap-2">
      <div className="relative h-[74px] w-[74px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 74 74" aria-label={`${label}: ${value}`} role="img">
          <circle cx="37" cy="37" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <motion.circle cx="37" cy="37" r={radius} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray={circumference} initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: circumference - (circumference * value) / 100 }} transition={{ delay, duration: 1.2, ease: 'easeOut' }} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-lg font-bold text-white">{value}</span>
      </div>
      <span className="text-center text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-400">{label}</span>
    </motion.div>
  );
}

export default function Hero() {
  const [url, setUrl] = useState('');
  const [analyzed, setAnalyzed] = useState(false);
  const [optimized, setOptimized] = useState(true);
  const [error, setError] = useState('');

  // URL Validation Helper
  const isValidUrl = (input: string) => {
    try {
      const formattedInput = input.match(/^https?:\/\//) ? input : `https://${input}`;
      const parsedUrl = new URL(formattedInput);
      
      // Ensures domain contains at least one dot (e.g., domain.com)
      return parsedUrl.hostname.includes('.');
    } catch {
      return false;
    }
  };

  const handleAnalyze = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setError('Please enter a website URL.');
      setAnalyzed(false);
      return;
    }

    if (!isValidUrl(trimmedUrl)) {
      setError('Please enter a valid website URL (e.g., domain.com or https://domain.com).');
      setAnalyzed(false);
      return;
    }

    setError('');
    setAnalyzed(true);
  };

  return (
    <section className="hero-grid relative overflow-hidden px-4 pb-20 pt-32 md:px-8 md:pt-4 lg:px-12">
      <div className="ambient-glow ambient-glow-cyan" />
      <div className="ambient-glow ambient-glow-purple" />
      <div className="relative z-10 mx-auto grid max-w-[1440px] items-center gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-7 flex w-fit items-center gap-2 border border-cyan-300/20 bg-cyan-300/[0.05] px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#00f2fe]" /> Now booking Q4 builds</div>
          <h1 className="max-w-3xl font-grotesk text-[clamp(3.1rem,7vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.04em] text-white">Websites That Turn <span className="gradient-text">Visitors Into Revenue.</span></h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">Our goal is to support small businesses. We build ultra-fast, high-converting websites designed to scale your business.</p>
          <div className="mt-9 flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-300"><a href="#contact" className="gradient-button inline-flex items-center gap-3 px-5 py-3.5 text-[11px] uppercase tracking-[0.16em] text-[#061018] transition-transform hover:scale-105">Start a project <ArrowRight size={15} /></a><a href="#projects" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-slate-300 transition-colors hover:text-[#00f2fe]">Explore the work <ArrowRight size={15} /></a></div>
          <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.14em] text-slate-500"><span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> 50+ launches</span><span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> 2-3 week delivery</span><span className="flex items-center gap-2"><Check size={13} className="text-[#00f2fe]" /> Human-led, always</span></div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.7 }} className="audit-shell">
          <div className="audit-card relative overflow-hidden border border-white/10 bg-[#121824]/90 p-5 shadow-2xl backdrop-blur-md md:p-7">
            <div className="mb-6 flex items-start justify-between gap-4"><div><div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#00f2fe]"><Gauge size={13} /> Live site audit</div><h2 className="font-grotesk text-xl font-bold text-white">See what your site could feel like.</h2></div><div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-slate-500"><LockKeyhole size={12} /> Private & secure</div></div>
            
            <form onSubmit={handleAnalyze} className="flex flex-col gap-2 sm:flex-row">
              <input
                aria-label="Website URL"
                value={url}
                onChange={(event) => {
                  setUrl(event.target.value);
                  if (error) setError('');
                }}
                placeholder="Enter your website URL"
                className={`min-w-0 flex-1 border bg-[#0a0d14] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 transition-colors ${
                  error ? 'border-rose-500/80 focus:border-rose-500' : 'border-white/10 focus:border-[#00f2fe]/60'
                }`}
              />
              <button type="submit" className="gradient-button flex items-center justify-center gap-2 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[#061018] transition-transform hover:scale-[1.02]"><Zap size={14} /> Analyze site</button>
            </form>

            {error && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-rose-400">
                <AlertCircle size={14} /> {error}
              </p>
            )}

            {analyzed && !error && (
              <p className="mt-3 text-xs text-[#a8ff78]">Demo audit ready for {url.replace(/^https?:\/\//, '')}.</p>
            )}

            <div className="my-7 flex items-center justify-between border-b border-white/10 pb-4"><div><p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">Previewing</p><p className="mt-1 text-sm font-bold text-white">{optimized ? 'Devloom build' : 'Your current site'}</p></div><div className="flex rounded border border-white/10 bg-[#0a0d14] p-1 text-[9px] font-bold uppercase tracking-[0.1em]"><button type="button" onClick={() => setOptimized(false)} className={`px-3 py-2 transition-colors ${!optimized ? 'bg-rose-400/15 text-rose-300' : 'text-slate-500'}`}>Current site</button><button type="button" onClick={() => setOptimized(true)} className={`px-3 py-2 transition-colors ${optimized ? 'bg-cyan-300/15 text-cyan-200' : 'text-slate-500'}`}>Devloom build</button></div></div>
            <div className="grid grid-cols-2 gap-y-6 sm:grid-cols-4">{scores.map((score, index) => <ScoreRing key={score.label} {...score} value={optimized ? score.value : Math.max(38, score.value - 42)} delay={index * 0.1} />)}</div>
            <div className={`mt-7 flex items-center gap-3 border p-3 text-xs ${optimized ? 'border-[#a8ff78]/20 bg-[#a8ff78]/[0.04] text-[#c8ffb3]' : 'border-rose-300/20 bg-rose-300/[0.04] text-rose-200'}`}><Sparkles size={16} /><span>{optimized ? 'Lightning fast / optimized for action' : 'Slow load / missed conversion opportunities'}</span></div>
            <p className="mt-6 text-sm leading-6 text-slate-400">Want scores like this? <a href="#contact" className="font-semibold text-white underline decoration-[#00f2fe] underline-offset-4">Get a free 5-minute teardown from our engineers.</a></p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}