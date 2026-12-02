'use client';

import Link from 'next/link';

type CSRButtonProps = {
  href?: string;
  label?: string;
  disabled?: boolean;
  external?: boolean;
};

export default function CSRButton({
  href = '#',
  label = 'Button',
  disabled = false,
  external = true,
}: CSRButtonProps) {
  return (
    <>
      <style>{`
        .csr-btn {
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

        .csr-btn.disabled {
          cursor: not-allowed;
          opacity: 0.5;
          color: #999;
          pointer-events: none;
        }

        /* Border */
        .csr-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          border: 1px solid #00E5FF;
          opacity: 0.45;
          transition: opacity 0.3s;
        }

        /* Scan line sweep on hover */
        .csr-btn::after {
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

        .csr-btn:not(.disabled):hover::before { 
          opacity: 1;
          background: transparent;
        }
        .csr-btn:not(.disabled):hover::after { 
          animation: csr-scan 0.55s ease forwards;
        }
        .csr-btn:not(.disabled):hover {
          color: #00E5FF;
          background: transparent;
          text-shadow: 0 0 8px rgba(0, 229, 255, 0.85);
          filter: drop-shadow(0 0 5px rgba(0, 229, 255, 0.35));
        }
        .csr-btn:not(.disabled):active { 
          transform: scale(0.97);
        }

        @keyframes csr-scan {
          0%   { left: -60%; }
          100% { left: 120%; }
        }

        /* Corner accents */
        .csr-btn .csr-corner {
          position: absolute;
          width: 7px;
          height: 7px;
          transition: width 0.25s, height 0.25s;
        }
        .csr-btn:not(.disabled):hover .csr-corner { 
          width: 13px;
          height: 13px;
        }

        .csr-btn .csr-corner.tl { 
          top: -1px;
          left: -1px;
          border-top: 2px solid #00E5FF;
          border-left: 2px solid #00E5FF;
        }
        .csr-btn .csr-corner.tr { 
          top: -1px;
          right: -1px;
          border-top: 2px solid #00E5FF;
          border-right: 2px solid #00E5FF;
        }
        .csr-btn .csr-corner.bl { 
          bottom: -1px;
          left: -1px;
          border-bottom: 2px solid #00E5FF;
          border-left: 2px solid #00E5FF;
        }
        .csr-btn .csr-corner.br { 
          bottom: -1px;
          right: -1px;
          border-bottom: 2px solid #00E5FF;
          border-right: 2px solid #00E5FF;
        }

        /* Arrow */
        .csr-btn .csr-arrow {
          display: inline-block;
          font-size: 13px;
          transition: transform 0.25s;
        }
        .csr-btn:not(.disabled):hover .csr-arrow { 
          transform: translateX(3px) translateY(-3px);
        }
      `}</style>

      {disabled ? (
        <span className={`csr-btn disabled`}>
          <div className="csr-corner tl" />
          <div className="csr-corner tr" />
          <div className="csr-corner bl" />
          <div className="csr-corner br" />
          <span className="csr-arrow">↗</span>
          {label}
        </span>
      ) : external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="csr-btn"
        >
          <div className="csr-corner tl" />
          <div className="csr-corner tr" />
          <div className="csr-corner bl" />
          <div className="csr-corner br" />
          <span className="csr-arrow">↗</span>
          {label}
        </a>
      ) : (
        <Link href={href} className="csr-btn">
          <div className="csr-corner tl" />
          <div className="csr-corner tr" />
          <div className="csr-corner bl" />
          <div className="csr-corner br" />
          <span className="csr-arrow">↗</span>
          {label}
        </Link>
      )}
    </>
  );
}

