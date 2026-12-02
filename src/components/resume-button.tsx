'use client';

import Link from 'next/link';

type ResumeButtonProps = {
  href?: string;
  label?: string;
};

export default function ResumeButton({
  href = '/resume.pdf',
  label = 'Resume',
}: ResumeButtonProps) {
  return (
    <>
      <style>{`
        .resume-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 22px;
          background: white;
          border: none;
          cursor: pointer;
          font-family: var(--font-grotesk), monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: black;
          text-decoration: none;
          outline: none;
          overflow: hidden;
          transition: color 0.2s, filter 0.2s, transform 0.1s;
        }

        /* Border */
        .resume-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid #00E5FF;
          opacity: 0.45;
          transition: opacity 0.3s;
        }

        /* Scan line sweep on hover */
        .resume-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0, 229, 255, 0.13),
            transparent
          );
        }

        .resume-btn:hover::before { opacity: 1;background:transparent }
        .resume-btn:hover::after  { animation: resume-scan 0.55s ease forwards; }
        .resume-btn:hover         {
          color: #00E5FF;
          background:transparent;
          text-shadow: 0 0 8px rgba(0, 229, 255, 0.85);
          filter: drop-shadow(0 0 5px rgba(0, 229, 255, 0.35));
        }
        .resume-btn:active        { transform: scale(0.97); }

        @keyframes resume-scan {
          0%   { left: -60%; }
          100% { left: 120%; }
        }

        /* Corner accents */
        .resume-btn .rb-corner {
          position: absolute;
          width: 7px;
          height: 7px;
          transition: width 0.25s, height 0.25s;
        }
        .resume-btn:hover .rb-corner { width: 13px; height: 13px; }

        .resume-btn .rb-corner.tl { top:-1px;    left:-1px;  border-top:2px solid #00E5FF; border-left:2px solid #00E5FF;   }
        .resume-btn .rb-corner.tr { top:-1px;    right:-1px; border-top:2px solid #00E5FF; border-right:2px solid #00E5FF;  }
        .resume-btn .rb-corner.bl { bottom:-1px; left:-1px;  border-bottom:2px solid #00E5FF; border-left:2px solid #00E5FF;  }
        .resume-btn .rb-corner.br { bottom:-1px; right:-1px; border-bottom:2px solid #00E5FF; border-right:2px solid #00E5FF; }

        /* Arrow */
        .resume-btn .rb-arrow {
          display: inline-block;
          font-size: 13px;
          transition: transform 0.25s;
        }
        .resume-btn:hover .rb-arrow { transform: translateX(3px) translateY(-3px); }
      `}</style>

      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="resume-btn"
      >
        <span className="rb-corner tl" />
        <span className="rb-corner tr" />
        <span className="rb-corner bl" />
        <span className="rb-corner br" />
        {label}
        <span className="rb-arrow">↗</span>
      </Link>
    </>
  );
}