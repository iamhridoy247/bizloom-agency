import React from 'react';

const stats = [
    { label: 'Years of Professional Experience', value: '2+' },
    { label: 'Commits per month average', value: '150+' },
    { label: 'Uptime focus & reliability', value: '24/7' },
];

export default function StatsSection() {
    return (
        <section className="relative overflow-hidden border-y border-white/5 bg-[#030712]">
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
                    backgroundSize: '30px 30px',
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none" />

            <div className="relative max-w-[1440px] mx-auto px-4 py-5 md:px-8 lg:px-12">
                <div className="grid grid-cols-1 text-center gap-10 md:grid-cols-3 md:gap-35 md:text-left lg:gap-55">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col gap-3 group">
                            <span className="text-2xl md:text-4xl font-bold text-[#00E5FF] tracking-tighter transition-transform duration-300 group-hover:scale-105">
                                {stat.value}
                            </span>
                            <span className="text-[8px] md:text-[10px] uppercase tracking-[0.25em] text-gray-400 font-semibold max-w-[200px] leading-relaxed mx-auto md:mx-0">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}