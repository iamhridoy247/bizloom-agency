'use client';

import Image from 'next/image';
import {
    ArrowUpRight,
    Check,
    LineChart,
    MousePointer2,
    ShieldCheck,
    Star,
    Zap,
    Bot,
    Search,
    Sparkles,
    Boxes,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const pillars = [
    { icon: Zap, title: 'Speed is a feature', text: 'Next.js performance, lean code, and instant-feeling interactions that keep attention where it belongs.' },
    { icon: MousePointer2, title: 'Designed to convert', text: 'Every screen gives visitors a clear next move, shaped by strategy rather than decoration.' },
    { icon: Bot, title: 'AI & Search Visibility', text: 'Structured data & LLM-ready architecture so your small business gets cited by ChatGPT, Perplexity, and Google.' },
    { icon: LineChart, title: 'Ready to measure', text: 'SEO, analytics, and conversion events are configured so growth never has to guess.' },
    { icon: Boxes, title: 'Inventory Management', text: 'Real-time stock tracking, automated reorder alerts, and total visibility over your supply chain.' },
    { icon: ShieldCheck, title: 'No agency fog', text: 'One focused team, clear milestones, and a site you can actually feel proud to share.' },
];

const process = [
    ['01', 'Audit & strategy', 'We find the friction, clarify the offer, and map the shortest path to action.'],
    ['02', 'Modern UI design', 'We turn the strategy into a visual system that feels unmistakably yours.'],
    ['03', 'Full-stack build', 'Clean, scalable code brings the experience to life across every screen.'],
    ['04', 'Launch & scale', 'We ship, measure, and keep improving the parts that move the business.'],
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
        title: 'A clearer path from browsing to buying.',
        text: 'A welcoming marketplace experience featuring an AI assistant, built-in inventory management system, and sales tracker to turn product discovery into confident checkout.',
        metric: '0.4s load time',
        className: 'md:col-span-2',
        isCarousel: true,
    },
    {
        images: ['/toolq1.JPG'],
        type: 'SaaS platform',
        title: 'Many useful tools, one simple starting point.',
        text: 'A busy service made easier to explore, understand, and use.',
        metric: '+140% conversion',
        isCarousel: false,
    },
    {
        images: ['/signal.png'],
        type: 'Community',
        title: 'A community people return to.',
        text: 'A focused local experience that keeps conversations easy to find.',
        metric: '98 performance',
        isCarousel: false,
    },
];

export function TrustAndProblem() {
    return (
        <>
            {/* Stats Bar */}
            <section id="stats" className="border-y border-white/10 bg-[#070a0f] py-6">
                <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 text-center sm:grid-cols-3 md:px-8 lg:px-12">
                    {[
                        '50+ projects delivered',
                        '2-3 week average turnaround',
                        '100% focused on growing small businesses',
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

            {/* Modern Redesigned Feature Section */}
            <section className="relative overflow-hidden bg-[#0a0d14] px-4 py-24 md:px-8 lg:px-12">
                {/* Glow Effects */}
                <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#00f2fe]/10 blur-[120px]" />
                <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#7f00ff]/10 blur-[120px]" />

                <div className="mx-auto max-w-[1440px]">
                    {/* Header */}
                    <div className="mb-16 max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#00f2fe]/30 bg-[#00f2fe]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#00f2fe]">
                            <Sparkles size={14} /> The Devloom Difference
                        </span>
                        <h2 className="mt-4 font-grotesk text-3xl font-bold text-white md:text-5xl md:leading-tight">
                            We help small businesses get discovered and convert visitors into loyal clients.
                        </h2>
                        <p className="mt-4 text-lg leading-relaxed text-slate-400">
                            We combine sharp brand positioning, high-converting modern UI, and search engine optimization so your business stands out on both Google and AI search engines like ChatGPT & Perplexity.
                        </p>
                    </div>

                    {/* Bento Cards */}
                    <div className="grid gap-6 md:grid-cols-3">
                        {/* Card 1: Small Business Discoverability */}
                        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0f1522] p-8 transition-all hover:border-[#00f2fe]/50 hover:bg-[#121929]">
                            <div className="mb-6 inline-flex rounded-lg border border-white/10 bg-[#162032] p-3 text-[#00f2fe]">
                                <Search size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Be Found everywhere customers look
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                Traditional SEO isn't enough anymore. We optimize your business for modern organic search algorithms so potential clients find you instantly.
                            </p>
                        </div>

                        {/* Card 2: AI Visibility Feature */}
                        <div className="group relative overflow-hidden rounded-xl border border-[#00f2fe]/30 bg-gradient-to-b from-[#0f172a] to-[#0d1322] p-8 shadow-[0_0_30px_rgba(0,242,254,0.05)] transition-all hover:border-[#00f2fe]/60">
                            <div className="absolute top-4 right-4 rounded-full border border-[#00f2fe]/40 bg-[#00f2fe]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#00f2fe]">
                                AI READY
                            </div>
                            <div className="mb-6 inline-flex rounded-lg border border-[#00f2fe]/30 bg-[#00f2fe]/10 p-3 text-[#00f2fe]">
                                <Bot size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Visible on AI search platforms
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                We structure your site data so AI platforms like ChatGPT, Perplexity, and Google Gemini accurately cite and recommend your small business to consumers.
                            </p>
                        </div>

                        {/* Card 3: High Conversion UI */}
                        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#0f1522] p-8 transition-all hover:border-[#00f2fe]/50 hover:bg-[#121929]">
                            <div className="mb-6 inline-flex rounded-lg border border-white/10 bg-[#162032] p-3 text-[#00f2fe]">
                                <Zap size={24} />
                            </div>
                            <h3 className="font-grotesk text-xl font-bold text-white">
                                Turn visits into actual sales
                            </h3>
                            <p className="mt-3 text-sm leading-6 text-slate-400">
                                A good-looking site is useless if it doesn't sell. Every element we design guides your visitors directly toward booking calls or purchasing.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export function Services() {
    return (
        <section id="services" className="bg-[#121824] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 max-w-2xl">
                    <span className="eyebrow">What you get</span>
                    <h2 className="section-title mt-4">A website built to grow your business.</h2>
                </div>
                <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
                    {pillars.map(({ icon: Icon, title, text }, index) => (
                        <motion.article
                            whileHover={{ backgroundColor: 'rgba(0,242,254,0.04)' }}
                            key={title}
                            className="bg-[#0f151f] p-8 md:p-10"
                        >
                            <div className="mb-14 flex items-center justify-between">
                                <Icon className="text-[#00f2fe]" size={25} strokeWidth={1.5} />
                                <span className="font-mono text-xs text-slate-600">0{index + 1}</span>
                            </div>
                            <h3 className="mb-3 font-grotesk text-2xl font-bold text-white">{title}</h3>
                            <p className="max-w-sm leading-7 text-slate-400">{text}</p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function Process() {
    return (
        <section id="process" className="bg-[#0a0d14] px-4 py-28 md:px-8 lg:px-12">
            <div className="mx-auto max-w-[1440px]">
                <div className="mb-14 max-w-2xl">
                    <span className="eyebrow">How it works</span>
                    <h2 className="section-title mt-4">Small team energy. Senior-level output.</h2>
                </div>
                <div className="relative grid gap-10 md:grid-cols-4 md:gap-8">
                    <div className="absolute left-0 right-0 top-2 hidden h-px bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#7f00ff] md:block" />
                    {process.map(([number, title, text]) => (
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
                            <h3 className="mt-7 font-grotesk text-xl font-bold text-white">{title}</h3>
                            <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}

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
            <div className="relative flex h-72 items-center justify-center overflow-hidden bg-[#161e2b] p-4 md:h-[380px]">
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
                                        className="absolute flex h-[85%] max-w-[80%] cursor-pointer items-center justify-center"
                                    >
                                        <div
                                            className={`relative h-full w-auto overflow-hidden rounded-xl border transition-all ${isCenter
                                                    ? 'border-[#00f2fe]/60 shadow-[0_0_30px_rgba(0,242,254,0.2)] ring-1 ring-[#00f2fe]/30'
                                                    : 'border-white/20 hover:border-white/40'
                                                }`}
                                        >
                                            <Image
                                                src={img}
                                                alt={`${project.title} slide ${idx + 1}`}
                                                width={800}
                                                height={600}
                                                className="h-full w-auto object-contain"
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
                                    className="absolute left-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#0a0d14]/80 p-2 text-white opacity-0 backdrop-blur-md transition-all hover:bg-[#00f2fe] hover:text-[#061018] group-hover:opacity-100"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={handleNext}
                                    type="button"
                                    aria-label="Next image"
                                    className="absolute right-3 top-1/2 z-30 -translate-y-1/2 rounded-full border border-white/20 bg-[#0a0d14]/80 p-2 text-white opacity-0 backdrop-blur-md transition-all hover:bg-[#00f2fe] hover:text-[#061018] group-hover:opacity-100"
                                >
                                    <ChevronRight size={16} />
                                </button>

                                <div className="absolute bottom-4 right-4 z-30 flex gap-1.5 rounded-full border border-white/10 bg-[#0a0d14]/80 px-2.5 py-1.5 backdrop-blur-sm">
                                    {project.images.map((_, idx) => (
                                        <button
                                            key={idx}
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
                    <div className="relative flex h-full w-full items-center justify-center p-4">
                        <div className="relative h-full w-auto overflow-hidden rounded-xl border border-white/10">
                            <Image
                                src={project.images[0]}
                                alt={project.title}
                                width={800}
                                height={600}
                                className="h-full w-auto object-contain transition-transform duration-700 group-hover:scale-105"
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
                        Start your project <ArrowUpRight size={16} />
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

export function ProofAndPricing() {
    const [retainer, setRetainer] = useState(false);
    const packages = retainer
        ? [
            { name: 'Care', originalPrice: null, price: '$490/mo', text: 'Your always-on web partner.', items: ['Monthly improvements', 'Analytics & AI Search tracking', 'Priority support', 'Ongoing experiments'] },
            { name: 'Growth', originalPrice: null, price: '$890/mo', text: 'A steady conversion engine.', items: ['New landing pages', 'Conversion experiments', 'SEO & AI Search content', 'Weekly async updates'] },
            { name: 'Scale', originalPrice: null, price: 'Custom', text: 'A senior team on call.', items: ['Full product support', 'Custom integrations', 'Priority roadmap', 'Dedicated strategy'] },
        ]
        : [
            { name: 'Starter Site', originalPrice: 'From $700', price: 'From $500', note: 'for small business', text: 'A focused home for a new or local business.', items: ['Up to 5 key pages', 'Conversion-focused structure', 'Mobile-ready design', 'AI Search optimization', '2-week launch target'] },
            { name: 'Growth Site', originalPrice: 'From $1,500', price: 'From $1,200', note: 'for small business', text: 'A stronger sales engine for a business ready to grow.', items: ['Up to 10 pages', 'Offer and inquiry flow', 'Portfolio or booking sections', 'Full AI & Google SEO setup', '3-week launch target'] },
            { name: 'Custom Build', originalPrice: null, price: 'Let’s talk', text: 'A tailored experience for a bigger idea.', items: ['Fully bespoke page plan', 'Custom customer journey', 'Priority collaboration', 'Timeline shaped around you'] },
        ];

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
                            <article key={testimonial.name} className="border border-white/10 bg-[#121824] p-7">
                                <div className="mb-8 flex gap-1 text-[#00f2fe]" aria-label="5 out of 5 stars">
                                    {Array.from({ length: 5 }, (_, index) => (
                                        <Star key={index} size={13} fill="currentColor" />
                                    ))}
                                </div>
                                <p className="min-h-28 text-lg leading-8 text-white">“{testimonial.quote}”</p>
                                <div className="mt-7 border-t border-white/10 pt-5">
                                    <p className="text-sm font-bold text-slate-300">{testimonial.name}</p>
                                    <p className="mt-0.5 text-xs text-slate-500">{testimonial.location}</p>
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
                        <div className="flex border border-white/10 bg-[#0a0d14] p-1 text-[10px] font-bold uppercase tracking-[0.12em]">
                            <button
                                type="button"
                                onClick={() => setRetainer(false)}
                                className={`px-4 py-2.5 ${!retainer ? 'bg-white text-[#0a0d14]' : 'text-slate-500'}`}
                            >
                                One-time build
                            </button>
                            <button
                                type="button"
                                onClick={() => setRetainer(true)}
                                className={`px-4 py-2.5 ${retainer ? 'bg-white text-[#0a0d14]' : 'text-slate-500'}`}
                            >
                                Monthly retainer
                            </button>
                        </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-3">
                        {packages.map((pack, index) => (
                            <article
                                key={pack.name}
                                className={`relative border p-7 ${index === 1 ? 'border-[#00f2fe]/60 bg-[#0d1a24] shadow-[0_0_35px_rgba(0,242,254,0.1)]' : 'border-white/10 bg-[#0a0d14]'
                                    }`}
                            >
                                {index === 1 && <span className="absolute right-5 top-5 text-[9px] font-bold uppercase tracking-[0.15em] text-[#00f2fe]">Most popular</span>}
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

                                <ul className="my-8 space-y-3 border-t border-white/10 pt-6">
                                    {pack.items.map((item) => (
                                        <li key={item} className="flex gap-3 text-sm text-slate-300">
                                            <Check size={16} className="mt-0.5 shrink-0 text-[#00f2fe]" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#00f2fe]">
                                    Talk to us <ArrowUpRight size={15} />
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

export function FAQ() {
    const questions = [
        ['How quickly can we launch?', 'Most focused sites go live in 2-3 weeks.'],
        ['How do you help small businesses grow?', 'We design conversion-first layouts and structure your site data so you get found on both search engines and AI recommendation engines like ChatGPT and Perplexity.'],
        ['What do you need from me?', 'A conversation about your business, your offer, and the customers you want to reach.'],
        ['Do I need to know anything technical?', 'No. We handle every detail and explain decisions in plain language.'],
        ['What happens after launch?', 'We measure, refine, and remain available for updates and ongoing support.'],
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
                            <summary className="cursor-pointer list-none pr-8 font-grotesk text-lg font-bold text-white">
                                {question}
                                <span className="float-right text-[#00f2fe] transition-transform group-open:rotate-45">+</span>
                            </summary>
                            <p className="mt-4 max-w-2xl leading-7 text-slate-400">{answer}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}