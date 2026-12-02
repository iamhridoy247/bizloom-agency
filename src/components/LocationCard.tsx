'use client';

import React, { useEffect, useRef, useState } from 'react';

const LordIcon = (props: React.HTMLAttributes<HTMLElement> & Record<string, unknown>) =>
    React.createElement('lord-icon', props);

const LINES = [
    { cmd: '$ whoarewe', out: '→ Bizloom' },
    { cmd: '$ git log', out: '→ lets build what you think' },
    { cmd: '$ ping world', out: '→ Ready to collaborate' },
];

const CHAR_SPEED = 38;   // ms per character
const LINE_PAUSE = 420;  // ms pause after each output line

export default function LocationCard() {
    const [rendered, setRendered] = useState<
        { cmd: string; out: string; cmdDone: boolean; outDone: boolean }[]
    >([]);
    const [cursor, setCursor] = useState(true);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Blinking cursor
    useEffect(() => {
        const t = setInterval(() => setCursor(c => !c), 530);
        return () => clearInterval(t);
    }, []);

    // Typing engine
    useEffect(() => {
        let cancelled = false;

        const wait = (ms: number) =>
            new Promise<void>(res => setTimeout(res, ms));

        const typeString = async (
            str: string,
            onChar: (s: string) => void
        ) => {
            for (let i = 1; i <= str.length; i++) {
                if (cancelled) return;
                onChar(str.slice(0, i));
                await wait(CHAR_SPEED);
            }
        };

        (async () => {
            await wait(600);

            for (let i = 0; i < LINES.length; i++) {
                if (cancelled) return;
                const { cmd, out } = LINES[i];

                // Push empty line slot
                setRendered(prev => [
                    ...prev,
                    { cmd: '', out: '', cmdDone: false, outDone: false },
                ]);

                // Type the command
                await typeString(cmd, typed =>
                    setRendered(prev =>
                        prev.map((l, idx) =>
                            idx === i ? { ...l, cmd: typed } : l
                        )
                    )
                );

                // Mark command done, start output
                setRendered(prev =>
                    prev.map((l, idx) =>
                        idx === i ? { ...l, cmdDone: true } : l
                    )
                );

                await wait(180);

                // Type the output
                await typeString(out, typed =>
                    setRendered(prev =>
                        prev.map((l, idx) =>
                            idx === i ? { ...l, out: typed } : l
                        )
                    )
                );

                setRendered(prev =>
                    prev.map((l, idx) =>
                        idx === i ? { ...l, outDone: true } : l
                    )
                );

                await wait(LINE_PAUSE);
            }
        })();

        return () => { cancelled = true; };
    }, []);

    // Auto-scroll terminal (scroll only within terminal container, not the page)
    useEffect(() => {
        const terminalContainer = bottomRef.current?.closest(
            'div[style*="maxHeight"]'
        ) as HTMLElement;
        if (terminalContainer) {
            terminalContainer.scrollTop = terminalContainer.scrollHeight;
        }
    }, [rendered]);

    return (
        <div className="bg-[#0a0d14] border border-white/10 p-8 rounded-[4px] flex flex-col gap-5">

            {/* Header */}
            <div className="flex justify-between items-center gap-4">
                <div className="flex flex-col gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-semibold">
                        Base of Operations
                    </span>
                    <p className="font-grotesk text-lg font-bold text-white">Worldwide</p>
                </div>
                <LordIcon
                    src="https://cdn.lordicon.com/onmwuuox.json"
                    trigger="loop"
                    delay="1500"
                    state="in-jump-dynamic"
                    colors="primary:#00E5FF,secondary:#ffffff"
                    style={{ width: '36px', height: '36px' }}
                />
                </div>

            {/* Terminal */}
            <div
                className="relative w-full rounded-[2px] overflow-hidden border border-white/5"
                style={{ background: '#0d1117' }}
            >
                {/* Top bar */}
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                    <span
                        className="ml-auto text-[10px] tracking-widest uppercase"
                        style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'var(--font-grotesk)' }}
                    >
                        bash
                    </span>
                </div>

                {/* Lines */}
                <div
                    className="p-4 flex flex-col gap-1 overflow-y-auto"
                    style={{
                        minHeight: '160px',
                        maxHeight: '200px',
                        fontFamily: 'var(--font-mono, monospace)',
                        fontSize: '12px',
                        lineHeight: '1.7',
                    }}
                >
                    {rendered.map((line, i) => (
                        <div key={i}>
                            {/* Command line */}
                            <div className="flex items-center gap-2">
                                <span style={{ color: '#00E5FF' }}>❯</span>
                                <span className="text-white/90">{line.cmd}</span>
                                {/* Cursor on active command line */}
                                {!line.cmdDone && (
                                    <span
                                        className="inline-block w-[7px] h-[13px] ml-0.5"
                                        style={{
                                            background: '#00E5FF',
                                            opacity: cursor ? 1 : 0,
                                            transition: 'opacity 0.1s',
                                            verticalAlign: 'middle',
                                        }}
                                    />
                                )}
                            </div>

                            {/* Output line */}
                            {line.out && (
                                <div className="pl-4" style={{ color: 'rgba(255,255,255,0.45)' }}>
                                    {line.out}
                                    {/* Cursor on active output line */}
                                    {line.cmdDone && !line.outDone && (
                                        <span
                                            className="inline-block w-[7px] h-[13px] ml-0.5"
                                            style={{
                                                background: '#00E5FF',
                                                opacity: cursor ? 1 : 0,
                                                transition: 'opacity 0.1s',
                                                verticalAlign: 'middle',
                                            }}
                                        />
                                    )}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Idle cursor after all lines done */}
                    {rendered.length === LINES.length &&
                        rendered[LINES.length - 1]?.outDone && (
                            <div className="flex items-center gap-2 mt-1">
                                <span style={{ color: '#00E5FF' }}>❯</span>
                                <span
                                    className="inline-block w-[7px] h-[13px]"
                                    style={{
                                        background: '#00E5FF',
                                        opacity: cursor ? 1 : 0,
                                        transition: 'opacity 0.1s',
                                        verticalAlign: 'middle',
                                    }}
                                />
                            </div>
                        )}

                    <div ref={bottomRef} />
                </div>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2">
                <span>UTC +06:00</span>
                <span className="font-medium text-white uppercase tracking-wider">
                    Available for remote
                </span>
            </div>

        </div>
    );
}