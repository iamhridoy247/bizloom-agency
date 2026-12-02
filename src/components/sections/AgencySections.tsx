'use client';

import Image from 'next/image';
import {
    ArrowUpRight,
    Check,
    Star,
    Zap,
    Bot,
    Search,
    Sparkles,
    Rocket,
    PlayCircle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const launchIncludes = [
    'Clear offer & conversion-focused copy',
    'Fast, mobile-first custom website',
    'Lead forms, booking calendar or payments',
    'Google SEO, AI (GEO) & video SEO setup',
    'Analytics & conversion tracking',
    'Live on your domain—100% owned by you',
];

const standaloneServices = [
    {
        icon: Search,
        title: 'SEO',
        text: 'Fix what is holding your rankings back and turn high-intent Google searches into inbound leads.',
        items: ['Technical & on-page audit', 'Buyer-intent keyword & page plan', 'Speed, schema & content fixes', 'Clear monthly progress reports'],
    },
    {
        icon: Bot,
        title: 'GEO',
        text: 'Structure your brand and content so buyers find and trust you when asking ChatGPT, Perplexity, and Gemini.',
        items: ['AI visibility & competitor check', 'Structured data & entity setup', 'Citation-ready service answers', 'Mention & citation tracking'],
    },
    {
        icon: PlayCircle,
        title: 'Video SEO',
        text: 'Turn your YouTube and site videos into steady discovery on both Google Search and YouTube.',
        items: ['Video & channel audit', 'Search-driven titles & chapters', 'Transcripts & VideoObject schema', 'Video sitemap & indexation'],
    },
];

// [number, title, text, days]
const process: [string, string, string, string][] = [
    ['01', 'Lock scope & messaging', 'We sharpen your offer, map the pages that convert buyers, and lock brand basics so nothing stalls mid-build.', 'Days 1-2'],
    ['02', 'Design & build', 'Your mobile-first site, lead capture, booking flow, and payments come together on fast, clean code.', 'Days 3-5'],
    ['03', 'Visibility & tracking', 'Google SEO, AI search schema (GEO), video markup, and conversion tracking are configured before launch.', 'Day 6'],
    ['04', 'Launch & full handoff', 'We test across devices, connect your domain, walk you through everything, and hand over 100% ownership.', 'Day 7'],
];

const standaloneProcess = [
    ['01. Audit', 'We pinpoint why traffic or leads are leaking across your site, Google search, and AI answers.'],
    ['02. Prioritized roadmap', 'You get a clear action plan focused on the highest-impact fixes first—no filler tasks.'],
    ['03. Execution & reporting', 'We implement, publish, track leads, and report measurable progress every month.'],
];

const testimonials = [
    { name: 'Abdel Rahman', location: 'Russia', quote: 'They delivered my app/project within a short time yet on a minimal budget.' },
    { name: 'Stacey Mac', location: 'Missouri, USA', quote: "Excellent work. They built me a pixel-perfect website, exactly how I'd pictured it." },
    { name: 'Kristen Crabtree', location: 'Greater Pittsfield Area, USA', quote: 'They understood my idea and perfectly reflected it into the final product.' },
];

type Project = {
    images: string[];
    type: string;
    title: string;
    text: string;
    metric: string;
    className?: string;
    isCarousel?: boolean;
};

const projects: Project[] = [
    {
        images: ['/image1.png', '/img2.png', '/img3.png'],
        type: 'E-commerce',
        title: 'Turned a multi-vendor catalog into a fast buying flow.',
        text: 'Built a sub-second marketplace with an AI shopping assistant, live inventory management, and streamlined checkout—turning product discovery into confident orders.',
        metric: '0.4s load time',
        className: 'md:col-span-2',
        isCarousel: true,
    },
    {
        images: ['/toolq1.JPG'],
        type: 'SaaS platform',
        title: 'Simplified dozens of tools into one clear conversion path.',
        text: 'Replaced cluttered navigation with clean landing flows and instant tool access so first-time visitors immediately see value and sign up.',
        metric: '+140% conversion',
        isCarousel: false,
    },
    {
        images: ['/signal.png'],
        type: 'Community',
        title: 'Engineered for speed, retention, and local discovery.',
        text: 'A fast, distraction-free neighborhood platform built to keep discussions easy to find and bring members back daily.',
        metric: '98 performance',
        isCarousel: false,
    },
];

/* ------------------------------------------------------------------ */
/* Stats + intro                                                       */
/* ------------------------------------------------------------------ */

export function TrustAndProblem() {
    return (
        <>
            {/* Stats Bar */}
            <section id="stats" className="border-y border-white/10 bg-[#070a0f] py-6">
                <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 text-center sm:grid-cols-3 md:px-8 lg:px-12">
                    {[
                        'Fixed price & guaranteed launch date',
                        'Conversion design + SEO, GEO & video SEO',
                        '100% ownership of your site & code',
                    ].map((item) => (
                        <div key={item} className="flex items-center justify-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00f2fe] shadow-[0_0_8px_#00f2fe]" />
                            <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                                {item}
                            </span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Feature Section */}
            <section className="relative overflow-hidden bg-[#0a0d14] px-4 py-24 md:px-8 lg:px-12">
                {/* Glow Effects */}
                <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#00f2fe]/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#7f00ff]/10 blur-[120px]" />

                <div className="mx-auto max-w-[1440px]">
                    {/* Header */}
                    <div className="mb-16 max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#00f2fe]">
                            <Sparkles size={14} /> The Bizloom Difference
                        </span>
                        <h2 className="mt-4 font-grotesk text-3xl font-bold text-white md:text-5xl md:leading-tight">
                            Launch in days, not months. Built to bring customers from day one.
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-slate-400">
                            Slow agencies waste months and still hand you a site nobody finds. We ship fast, conversion-focused websites in 7 or 14 days—with Google SEO, AI search (GEO), and video SEO set up before you go live.
                        </p>
                    </div>

                    {/* Bento Cards */}
                    <div className="grid gap-6 md:grid-cols-3">
                        {/* Card 1: Fast launch */}
                        <div className="group relative overflow-hidden rounded border border-white/10 bg-[#0f1522] p-8 transition-all hover:border-[#00f2fe]/50 hover:bg-[#121929]">
                            <div className="mb-6 inline-flex rounded border border-white/10 bg-[#162032] p-3 text-[#00f2fe]">
                                <Rocket size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Live on schedule, never dragged out
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Fixed scope, clear milestones, and direct communication—so you start taking bookings and leads on the exact date we agree.
                            </p>
                        </div>

                        {/* Card 2: AI Visibility Feature */}
                        <div className="group relative overflow-hidden rounded border border-[#00f2fe]/35 bg-gradient-to-b from-[#0f172a] to-[#0d1322] p-8 shadow-[0_0_30px_rgba(0,242,254,0.05)] transition-all hover:border-[#00f2fe]/60">
                            <div className="absolute top-4 right-4 rounded-sm border border-[#00f2fe]/40 bg-[#00f2fe]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#00f2fe]">
                                AI READY
                            </div>
                            <div className="mb-6 inline-flex rounded border border-[#00f2fe]/30 bg-[#00f2fe]/10 p-3 text-[#00f2fe]">
                                <Bot size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Recommended when buyers ask AI
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                More buyers now ask ChatGPT, Perplexity, and Google Gemini who to hire. We structure your site data so AI platforms understand and cite your business.
                            </p>
                        </div>

                        {/* Card 3: Search + video */}
                        <div className="group relative overflow-hidden rounded border border-white/10 bg-[#0f1522] p-8 transition-all hover:border-[#00f2fe]/50 hover:bg-[#121929]">
                            <div className="mb-6 inline-flex rounded border border-white/10 bg-[#162032] p-3 text-[#00f2fe]">
                                <Search size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Traffic-ready from day one
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Google SEO and video SEO are built in before launch—so you never end up paying twice to make a good-looking website visible.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

/* ------------------------------------------------------------------ */
/* Services: launch package + standalone services                      */
/* ------------------------------------------------------------------ */

export function Services() {
    return (
        <section id="services" className="bg-[#121824] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 max-w-2xl">
                    <span className="eyebrow">Choose your path</span>
                    <h2 className="section-title mt-4">Start from scratch—or fix what you have.</h2>
                </div>

                {/* Door 1: Launch */}
                <motion.article
                    whileHover={{ backgroundColor: 'rgba(0,242,254,0.06)' }}
                    className="grid gap-10 border border-[#00f2fe]/40 bg-[#0d1a24] p-8 md:p-10 lg:grid-cols-[0.9fr_1.1fr]"
                >
                    <div>
                        <Rocket className="text-[#00f2fe]" size={25} strokeWidth={1.5} />
                        <h3 className="mt-8 font-grotesk text-2xl font-bold text-white">Launch my business</h3>
                        <p className="mt-3 max-w-sm leading-7 text-slate-400">
                            Need a credible, high-converting site fast? We handle messaging, design, build, forms/payments, and day-one search visibility in 7 or 14 days.
                        </p>
                        <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#00f2fe]">
                            Book your free launch call <ArrowUpRight size={16} />
                        </a>
                    </div>
                    <ul className="grid content-start gap-4 sm:grid-cols-2">
                        {launchIncludes.map((item) => (
                            <li key={item} className="flex gap-3 text-sm text-slate-300">
                                <Check size={16} className="mt-0.5 shrink-0 text-[#00f2fe]" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.article>

                {/* Door 2: Standalone */}
                <div className="mb-6 mt-14 max-w-2xl">
                    <h3 className="font-grotesk text-2xl font-bold text-white">Already have a site that isn&apos;t bringing leads?</h3>
                    <p className="mt-2 leading-7 text-slate-400">
                        Keep your current site and hire us for just one growth lever. Every plan starts with an honest audit and a prioritized roadmap.
                    </p>
                </div>
                <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
                    {standaloneServices.map(({ icon: Icon, title, text, items }) => (
                        <motion.article
                            whileHover={{ backgroundColor: 'rgba(0,242,254,0.04)' }}
                            key={title}
                            className="flex flex-col bg-[#0f151f] p-8 md:p-10"
                        >
                            <Icon className="text-[#00f2fe]" size={25} strokeWidth={1.5} />
                            <h3 className="mb-3 mt-10 font-grotesk text-2xl font-bold text-white">{title}</h3>
                            <p className="max-w-sm leading-7 text-slate-400">{text}</p>
                            <ul className="my-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                                {items.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm text-slate-300">
                                        <Check size={16} className="mt-0.5 shrink-0 text-[#00f2fe]" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                            <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#00f2fe]">
                                Book a free {title} audit <ArrowUpRight size={15} />
                            </a>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export function Process() {
    return (
        <section id="process" className="bg-[#0a0d14] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 max-w-2xl">
                    <span className="eyebrow">How it works</span>
                    <h2 className="section-title mt-4">A simple 4-step sprint from idea to live.</h2>
                    <p className="mt-4 leading-7 text-slate-400">
                        No messy handoffs or endless status meetings. Shown below for the 7-day launch—our 14-day option stretches the same clear milestones to fit extra pages and integrations.
                    </p>
                </div>
                <div className="relative grid gap-10 md:grid-cols-4 md:gap-8">
                    <div className="absolute left-0 right-0 top-2 hidden h-px bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#7f00ff] md:block" />
                    {process.map(([number, title, text, days]) => (
                        <motion.article
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: Number(number) * 0.04 }}
                            key={number}
                            className="relative"
                        >
                            <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-[#00f2fe] text-[8px] font-bold text-[#071018] shadow-[0_0_18px_rgba(0,242,254,0.7)]">
                                {number.slice(1)}
                            </span>
                            <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">{days}</p>
                            <h3 className="mt-1 font-grotesk text-xl font-bold text-white">{title}</h3>
                            <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
                        </motion.article>
                    ))}
                </div>

                {/* Standalone services flow */}
                <div className="mt-20 border-t border-white/10 pt-12">
                    <h3 className="font-grotesk text-2xl font-bold text-white">Only need SEO, GEO or video SEO?</h3>
                    <div className="mt-8 grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3">
                        {standaloneProcess.map(([title, text]) => (
                            <div key={title} className="bg-[#0f151f] p-7">
                                <p className="font-grotesk text-lg font-bold text-white">{title}</p>
                                <p className="mt-2 text-sm leading-7 text-slate-400">{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Work                                                                */
/* ------------------------------------------------------------------ */

function ProjectCard({ project }: { project: Project }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const total = project.images.length;

    // Reliable Auto Carousel Timer
    useEffect(() => {
        if (!project.isCarousel || total <= 1) return;

        const interval = setInterval(() => {
            // Only advance if the user is not hovering over the card
            if (!isHovered) {
                setActiveIndex((prev) => (prev + 1) % total);
            }
        }, 3000); // Cycles every 3 seconds

        return () => clearInterval(interval);
    }, [project.isCarousel, total, isHovered]);

    const handleNext = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setActiveIndex((prev) => (prev + 1) % total);
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setActiveIndex((prev) => (prev - 1 + total) % total);
    };

    const getPositionOffset = (imgIndex: number) => {
        let diff = imgIndex - activeIndex;
        if (diff > 1) diff -= total;
        if (diff < -1) diff += total;
        return diff;
    };

    return (
        <motion.article
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`group relative overflow-hidden border border-white/10 bg-[#0a0d14] ${project.className || ''}`}
        >
            {/* Visual Showcase Container */}
            <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#161e2b] px-4 pb-14 pt-6 md:h-[380px] md:px-6">
                {project.isCarousel ? (
                    <>
                        <div className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#00f2fe]/10 blur-3xl" />
                        <div className="relative flex h-full w-full items-center justify-center [perspective:1000px]">
                            {project.images.map((img, idx) => {
                                const offset = getPositionOffset(idx);
                                const isCenter = offset === 0;

                                let xPos = '0%';
                                let scale = 1;
                                let opacity = 1;
                                let zIndex = 20;
                                let rotateY = 0;

                                if (offset === -1) {
                                    xPos = '-32%';
                                    scale = 0.72;
                                    opacity = 0.45;
                                    zIndex = 10;
                                    rotateY = 15;
                                } else if (offset === 1) {
                                    xPos = '32%';
                                    scale = 0.72;
                                    opacity = 0.45;
                                    zIndex = 10;
                                    rotateY = -15;
                                } else if (!isCenter) {
                                    opacity = 0;
                                    scale = 0.5;
                                    zIndex = 0;
                                }

                                return (
                                    <motion.div
                                        key={img + idx}
                                        onClick={() => !isCenter && setActiveIndex(idx)}
                                        initial={false}
                                        animate={{
                                            x: xPos,
                                            scale,
                                            opacity,
                                            rotateY,
                                            zIndex,
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="absolute flex h-full max-w-[82%] cursor-pointer items-center justify-center"
                                    >
                                        <div
                                            className={`relative overflow-hidden rounded-lg border transition-all ${isCenter
                                                    ? 'border-[#00f2fe]/60 shadow-[0_0_30px_rgba(0,242,254,0.2)] ring-1 ring-[#00f2fe]/30'
                                                    : 'border-white/20 hover:border-white/40'
                                                }`}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${project.title} slide ${idx + 1}`}
                                                width={1920}
                                                height={922}
                                                className="h-auto max-h-48 w-auto max-w-full object-contain md:max-h-[270px]"
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {total > 1 && (
                            <>
                                <button
                                    onClick={handlePrev}
                                    type="button"
                                    aria-label="Previous image"
                                    className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#0a0d14]/80 p-2 text-white opacity-90 backdrop-blur-md transition-all hover:bg-[#00f2fe] hover:text-[#061018] md:opacity-0 md:group-hover:opacity-100"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={handleNext}
                                    type="button"
                                    aria-label="Next image"
                                    className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#0a0d14]/80 p-2 text-white opacity-90 backdrop-blur-md transition-all hover:bg-[#00f2fe] hover:text-[#061018] md:opacity-0 md:group-hover:opacity-100"
                                >
                                    <ChevronRight size={16} />
                                </button>

                                <div className="absolute bottom-4 right-4 z-30 flex gap-1.5 rounded-full border border-white/10 bg-[#0a0d14]/80 px-2.5 py-1.5 backdrop-blur-sm">
                                    {project.images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setActiveIndex(idx);
                                            }}
                                            className={`h-1.5 rounded-full transition-all ${idx === activeIndex ? 'w-5 bg-[#00f2fe]' : 'w-1.5 bg-white/40'
                                                }`}
                                            aria-label={`Go to slide ${idx + 1}`}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <div className="relative flex h-full w-full items-center justify-center">
                        <div className="relative overflow-hidden rounded-lg border border-white/10">
                            <Image
                                src={project.images[0]}
                                alt={project.title}
                                width={1900}
                                height={923}
                                className="h-auto max-h-48 w-auto max-w-full object-contain transition-transform duration-700 group-hover:scale-[1.03] md:max-h-[270px]"
                            />
                        </div>
                    </div>
                )}

                <span className="pointer-events-none absolute bottom-4 left-4 z-30 flex items-center gap-2 border border-[#00f2fe]/30 bg-[#071018]/90 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#b9fbff] backdrop-blur-sm">
                    <Zap size={12} /> {project.metric}
                </span>
            </div>

            <div className="p-7">
                <span className="eyebrow">{project.type}</span>
                <h3 className="mt-4 max-w-lg font-grotesk text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 max-w-lg leading-7 text-slate-400">{project.text}</p>
            </div>
        </motion.article>
    );
}

export function Work() {
    return (
        <section id="projects" className="bg-[#121824] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
                    <div>
                        <span className="eyebrow">Selected work</span>
                        <h2 className="section-title mt-4">Built to be remembered. Built to perform.</h2>
                    </div>
                    <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-[#00f2fe]">
                        Book a launch call <ArrowUpRight size={16} />
                    </a>
                </div>
                <div className="grid gap-5 md:grid-cols-2">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

/* ------------------------------------------------------------------ */
/* Testimonials + pricing                                              */
/* ------------------------------------------------------------------ */

type Pack = {
    name: string;
    originalPrice?: string | null;
    price: string;
    note?: string;
    badge?: string;
    cta: string;
    text: string;
    items: string[];
};

// NOTE: prices below are placeholders. Replace them with your real rates.
const launchPacks: Pack[] = [
    {
        name: '7-Day Launch',
        originalPrice: 'From $700',
        price: 'From $500',
        note: 'fixed scope',
        cta: 'Book 7-day launch',
        text: 'Best for founders and service businesses that need a credible, lead-ready site live fast.',
        items: ['Up to 5 conversion-focused pages', 'Clear messaging & brand basics', 'Mobile-ready design & lead forms', 'SEO, GEO & video SEO setup', 'Live on your domain in 7 days'],
    },
    {
        name: '14-Day Launch',
        originalPrice: 'From $1,500',
        price: 'From $1,200',
        note: 'fixed scope',
        badge: 'Most popular',
        cta: 'Book 14-day launch',
        text: 'Best for growing businesses needing multi-page funnels, booking, payments, and integrations.',
        items: ['Up to 10 pages', 'Booking calendar, payments & CRM flow', 'Case studies or portfolio sections', 'Full SEO, GEO & video SEO setup', 'Live on your domain in 14 days'],
    },
    {
        name: 'Custom Build',
        price: 'Let’s talk',
        cta: 'Scope a custom build',
        text: 'Best for SaaS, marketplaces, or custom web apps that need tailored workflows and architecture.',
        items: ['Bespoke architecture & page plan', 'Custom user journeys & dashboards', 'Priority collaboration', 'Milestone-based fixed quote'],
    },
];

const growthPacks: Pack[] = [
    {
        name: 'SEO',
        price: 'From $490/mo',
        cta: 'Start with an SEO audit',
        text: 'Turn high-intent Google searches into steady inbound leads.',
        items: ['Starts with a technical & ranking audit', 'On-page & site speed fixes', 'Buyer-intent content roadmap', 'Monthly lead & ranking reports'],
    },
    {
        name: 'GEO',
        price: 'From $490/mo',
        cta: 'Start with a GEO audit',
        text: 'Get understood and recommended in ChatGPT, Perplexity, and Gemini.',
        items: ['Starts with an AI visibility audit', 'Structured data & entity setup', 'Answer-ready service content', 'Mention & citation tracking'],
    },
    {
        name: 'Video SEO',
        price: 'From $390/mo',
        cta: 'Start with a Video SEO audit',
        text: 'Turn YouTube and embedded videos into searchable lead channels.',
        items: ['Starts with a video & channel audit', 'Search-driven titles & chapters', 'Transcripts & VideoObject schema', 'Video sitemap & indexation'],
    },
];

export function ProofAndPricing() {
    const [growth, setGrowth] = useState(false);
    const packages = growth ? growthPacks : launchPacks;

    return (
        <>
            <section id="testimonials" className="bg-[#0a0d14] px-4 py-28 md:px-8 lg:px-12">
                <div className="mx-auto max-w-[1440px]">
                    <div className="mb-14">
                        <span className="eyebrow">Kind words</span>
                        <h2 className="section-title mt-4">The work speaks. Clients speak louder.</h2>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {testimonials.map((testimonial) => (
                            <article key={testimonial.name} className="flex flex-col justify-between border border-white/10 bg-[#121824] p-7">
                                <div>
                                    <div className="mb-8 flex gap-1 text-[#00f2fe]" aria-label="5 out of 5 stars">
                                        {Array.from({ length: 5 }, (_, index) => (
                                            <Star key={index} size={13} fill="currentColor" />
                                        ))}
                                    </div>
                                    <p className="text-lg leading-8 text-white">“{testimonial.quote}”</p>
                                </div>
                                <div className="mt-7 border-t border-white/10 pt-5">
                                    <p className="text-sm font-bold text-slate-300">{testimonial.name}</p>
                                    <p className="mt-0.5 text-xs text-slate-400">{testimonial.location}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="pricing" className="bg-[#121824] px-4 py-28 md:px-8 lg:px-12">
                <div className="mx-auto max-w-[1440px]">
                    <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <span className="eyebrow">Engagement models</span>
                            <h2 className="section-title mt-4">The right level of momentum.</h2>
                        </div>
                        <div className="flex border border-white/10 bg-[#0a0d14] p-1 text-[10px] font-bold uppercase tracking-[0.12em]" role="group" aria-label="Pricing type">
                            <button
                                type="button"
                                aria-pressed={!growth}
                                onClick={() => setGrowth(false)}
                                className={`px-4 py-2.5 ${!growth ? 'bg-white text-[#0a0d14]' : 'text-slate-500'}`}
                            >
                                Launch packages
                            </button>
                            <button
                                type="button"
                                aria-pressed={growth}
                                onClick={() => setGrowth(true)}
                                className={`px-4 py-2.5 ${growth ? 'bg-white text-[#0a0d14]' : 'text-slate-500'}`}
                            >
                                SEO, GEO &amp; video SEO
                            </button>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {packages.map((pack) => (
                            <article
                                key={pack.name}
                                className={`relative flex flex-col border p-7 ${pack.badge ? 'border-[#00f2fe]/60 bg-[#0d1a24] shadow-[0_0_35px_rgba(0,242,254,0.1)]' : 'border-white/10 bg-[#0a0d14]'
                                    }`}
                            >
                                {pack.badge && <span className="absolute right-5 top-5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#00f2fe]">{pack.badge}</span>}
                                <h3 className="font-grotesk text-2xl font-bold text-white">{pack.name}</h3>
                                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{pack.text}</p>

                                <div className="mt-8 flex flex-wrap items-baseline gap-2">
                                    {pack.originalPrice && (
                                        <span className="text-lg font-medium text-slate-500 line-through">
                                            {pack.originalPrice}
                                        </span>
                                    )}
                                    <span className="text-2xl font-bold text-[#00f2fe]">{pack.price}</span>
                                    {pack.note && (
                                        <span className="text-xs font-medium text-slate-400 lowercase">
                                            ({pack.note})
                                        </span>
                                    )}
                                </div>

                                <ul className="my-8 flex-1 space-y-3 border-t border-white/10 pt-6">
                                    {pack.items.map((item) => (
                                        <li key={item} className="flex gap-3 text-sm text-slate-300">
                                            <Check size={16} className="mt-0.5 shrink-0 text-[#00f2fe]" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#contact" className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-white transition-colors hover:text-[#00f2fe]">
                                    {pack.cta} <ArrowUpRight size={15} />
                                </a>
                            </article>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-slate-400">
                        {growth
                            ? 'No long-term lock-ins. Need more than one channel? We bundle SEO, GEO, and video SEO into a single monthly plan.'
                            : 'Every build includes a fixed quote upfront, built-in revisions before launch, and 100% ownership of your code and domain.'}
                    </p>
                </div>
            </section>
        </>
    );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function FAQ() {
    const questions = [
        ['How quickly can we launch—and is 7 days really enough?', 'A focused site goes live in 7 days, and larger multi-page or integration-heavy builds take 14 days. Because we lock scope upfront and follow a structured sprint, you get a complete, fast website without months of back-and-forth.'],
        ['Do I own the website and code after launch?', 'Yes, 100%. Once launched, you own your domain, hosting, and source code outright—no proprietary platform lock-in or surprise maintenance fees.'],
        ['What if I don’t have all my copy or visuals ready?', 'No problem. We help sharpen your offer, structure your messaging, and guide you on exactly what details we need during Days 1-2 so your project never stalls.'],
        ['How do pricing and revisions work?', 'You get a clear, fixed quote before we start—never hourly billing surprises. Review checkpoints are built into the design and build milestones so everything is dialed in before launch.'],
        ['Can I hire you for just SEO, GEO or video SEO?', 'Yes. If you already have a site, each growth service starts with an audit and prioritized roadmap so you only pay for work that moves visibility and leads.'],
        ['Do you guarantee #1 rankings or AI citations?', 'No—and be wary of anyone who does. Nobody controls Google or AI model algorithms directly. We implement the technical foundation, content structure, and schema that maximize your visibility and track measurable progress.'],
    ];

    return (
        <section id="faq" className="bg-[#0a0d14] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-3xl">
                <div className="mb-12">
                    <span className="eyebrow">Questions, answered</span>
                    <h2 className="section-title mt-4">No mystery. Just momentum.</h2>
                </div>
                <div className="divide-y divide-white/10 border-y border-white/10">
                    {questions.map(([question, answer]) => (
                        <details key={question} className="group py-6">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-grotesk text-lg font-bold text-white [&::-webkit-details-marker]:hidden">
                                <span>{question}</span>
                                <span className="shrink-0 text-xl leading-none text-[#00f2fe] transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-4 max-w-2xl leading-7 text-slate-400">{answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}