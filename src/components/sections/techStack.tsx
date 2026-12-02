import React from 'react';

const LordIcon = (props: any) => React.createElement('lord-icon', props);

const TechBadge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-block bg-[#161a22] text-[#ededed] text-[11px] font-mono font-medium px-3 py-1.5 rounded-[4px] border border-white/5 uppercase tracking-wide">
    {children}
  </span>
);

const BorderedTech = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center gap-2 border border-white/10 rounded-sm px-4 py-2 text-sm text-[#ededed] bg-[#11141b]/50">
    <LordIcon
      src="https://cdn.lordicon.com/gvtjlyjf.json"
      trigger="in"
      delay="1500"
      state="in-reveal"
      colors="primary:#00E5FF,secondary:#ffffff"
      style={{ width: '16px', height: '16px' }}
    />
    <span>{children}</span>
  </div>
);

function TechnicalStack() {
  const frontEndTechs = ['React', 'Next.js', 'Tailwind CSS', 'TypeScript'];
  const engineeringTools = ['Git / GitHub', 'CI/CD Pipelines', 'Stripe Integration', 'System Design', 'Figma'];

  return (
    <section className="bg-primary text-foreground py-24">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 flex flex-col gap-16">

        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto flex flex-col gap-4">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#ededed] font-grotesk">
            The Technical Stack
          </h2>
          <p className="text-gray-400 text-base leading-relaxed">
            A curated selection of tools and technologies engineered for high-performance delivery.
          </p>
        </div>

        {/* Bento Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">

          {/* 1. Modern UI */}
          <div className="md:col-span-2 bg-[#0a0a0a] border border-white/10 p-8 rounded-[4px] flex flex-col gap-6 relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <LordIcon
                src="https://cdn.lordicon.com/vvkusrbh.json"
                trigger="loop"
                colors="primary:#00E5FF,secondary:#ffffff"
                style={{ width: '36px', height: '36px' }}
              />
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500 font-grotesk">Core Frontend</span>
            </div>
            <h3 className="text-2xl font-bold text-[#ededed] tracking-tight font-grotesk">Modern UI</h3>
            <div className="flex flex-wrap gap-2.5">
              {frontEndTechs.map(tech => (
                <TechBadge key={tech}>{tech}</TechBadge>
              ))}
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mt-1">
              Crafting pixel-perfect, responsive interfaces with a focus on clean architecture.
            </p>
          </div>

          {/* 2. Distributed Systems - JSON with VS Code Theme */}
          <div className="md:col-span-4 bg-[#0a0a0a] border border-white/10 p-8 rounded-[4px] flex flex-col md:flex-row gap-8 md:gap-10">
            <div className="flex-1 flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4">
                <LordIcon
                  src="https://cdn.lordicon.com/ailnzwyn.json"
                  trigger="loop"
                  colors="primary:#00E5FF,secondary:#ffffff"
                  style={{ width: '36px', height: '36px' }}
                />
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500 font-grotesk">System Logic</span>
              </div>
              <h3 className="text-2xl font-bold text-[#ededed] tracking-tight font-grotesk">Distributed Systems</h3>

              <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 mt-2">
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-gray-600 font-grotesk">Languages / Frameworks</span>
                  <p className="text-sm text-[#ededed] leading-relaxed">Node.js, Express,<br />NestJS, Python</p>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.1em] uppercase text-gray-600 font-grotesk">Databases</span>
                  <p className="text-sm text-[#ededed] leading-relaxed">PostgreSQL,<br />Redis, MongoDB</p>
                </div>
              </div>
            </div>

            {/* VS Code Theme Code Block */}
            <div className="flex-1 bg-[#11141b] p-6 rounded-[4px] border border-white/5 font-mono text-[12px] leading-relaxed overflow-x-auto shadow-inner">
              <pre>
                <code>
                  <span className="text-[#ce9178]">{`{`}</span><br />
                  {`  `} <span className="text-[#9cdcfe]">"service"</span>: <span className="text-[#ce9178]">"architect-core"</span>,<br />
                  {`  `} <span className="text-[#9cdcfe]">"concurrency"</span>: <span className="text-[#ce9178]">"high"</span>,<br />
                  {`  `} <span className="text-[#9cdcfe]">"integrity"</span>: <span className="text-[#b5cea8]">true</span>,<br />
                  {`  `} <span className="text-[#9cdcfe]">"metrics"</span>: <span className="text-[#ce9178]">{`{`}</span><br />
                  {`    `} <span className="text-[#9cdcfe]">"uptime"</span>: <span className="text-[#ce9178]">"99.99%"</span>,<br />
                  {`    `} <span className="text-[#9cdcfe]">"p99"</span>: <span className="text-[#ce9178]">"42ms"</span><br />
                  {`  `} <span className="text-[#ce9178]">{`}`}</span>,<br />
                  {`  `} <span className="text-[#9cdcfe]">"stack"</span>: [<span className="text-[#ce9178]">"NestJS"</span>, <span className="text-[#ce9178]">"Redis"</span>]<br />
                  <span className="text-[#ce9178]">{`}`}</span>
                </code>
              </pre>
            </div>
          </div>

          {/* 3. Cloud Infra */}
          <div className="md:col-span-3 bg-[#0a0a0a] border border-white/10 p-8 rounded-[4px] flex flex-col gap-6 relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <LordIcon
                src="https://cdn.lordicon.com/vbmtnozn.json"
                trigger="loop"
                colors="primary:#00E5FF,secondary:#ffffff"
                style={{ width: '36px', height: '36px' }}
              />
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500 font-grotesk">Deployment</span>
            </div>
            <h3 className="text-2xl font-bold text-[#ededed] tracking-tight font-grotesk">Infrastructure</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
              <BorderedTech>Node/Nest Backend</BorderedTech>
              <BorderedTech>Stripe Payments</BorderedTech>
              <BorderedTech>CI/CD Pipelines</BorderedTech>
              <BorderedTech>Redis Caching</BorderedTech>
            </div>
          </div>

          {/* 4. Workflow */}
          <div className="md:col-span-3 bg-[#0a0a0a] border border-white/10 p-8 rounded-[4px] flex flex-col gap-6 relative overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <LordIcon
                src="https://cdn.lordicon.com/fwkrbvja.json"
                trigger="loop"
                stroke="bold"
                state="loop-oscillate"
                colors="primary:#00E5FF,secondary:#ffffff"
                style={{ width: '36px', height: '36px' }}
              />
              <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-gray-500 font-grotesk">Workflow</span>
            </div>
            <h3 className="text-2xl font-bold text-[#ededed] tracking-tight font-grotesk">Engineering Tools</h3>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 mt-1 text-sm text-[#ededed]">
              {engineeringTools.map(tool => (
                <li key={tool} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full flex-shrink-0" />
                  {tool}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}

export default TechnicalStack;