import Link from 'next/link';

type ButtonProps = {
  label: string;
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
};

export default function Button({
  label,
  href,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: ButtonProps) {
  // .trim() ব্যবহার করা হয়েছে যেন অতিরিক্ত স্পেস না থাকে
  const base = `btn-fill ${className}`.trim();

  const inner = <span>{label}</span>;

  if (href) {
    return (
      <>
        <Style />
        {/* href থাকলে Link ব্যবহার হচ্ছে */}
        <Link href={href} className={base}>
          {inner}
        </Link>
      </>
    );
  }

  return (
    <>
      <Style />
      <button 
        type={type} 
        onClick={onClick} 
        disabled={disabled} 
        className={base}
      >
        {inner}
      </button>
    </>
  );
}

// স্টাইল সেকশন আগের মতোই থাকবে
function Style() {
  return (
    <style>{`
      .btn-fill {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 12px 28px;
        font-family: var(--font-grotesk), monospace;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        text-decoration: none;
        color: var(--foreground);
        background: transparent;
        border: 1px solid rgba(237, 237, 237, 0.25);
        cursor: pointer;
        overflow: hidden;
        transition: color 0.3s ease, border-color 0.3s ease;
      }
      .btn-fill::before {
        content: '';
        position: absolute;
        inset: 0;
        background: var(--secondary);
        transform: translateY(100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 0;
      }
      .btn-fill:hover {
        color: var(--primary);
        border-color: var(--secondary);
      }
      .btn-fill:hover::before {
        transform: translateY(0%);
      }
      .btn-fill span {
        position: relative;
        z-index: 1;
      }
      .btn-fill:active { transform: scale(0.97); }
      .btn-fill:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        pointer-events: none;
      }
    `}</style>
  );
}