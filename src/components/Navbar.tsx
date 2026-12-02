'use client';

import Link from 'next/link';
import React, { useState, useEffect, useRef } from 'react';
import { Sling as Hamburger } from 'hamburger-react';

function Navbar() {
  const hoverStyles =
    'text-sm font-medium text-slate-300 transition-colors hover:text-secondary hover:underline hover:underline-offset-4';

  const [isOpen, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuRef = useRef<HTMLDivElement>(null);

  const handleAnchorClick = (section: string, tab?: string) => (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      const hash = tab ? `#${section}?tab=${tab}` : `#${section}`;
      window.history.pushState(null, '', hash);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    setOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'process', 'projects', 'testimonials', 'pricing', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const getLinkClass = (section: string) => {
    return activeSection === section
      ? `${hoverStyles} text-secondary underline underline-offset-4`
      : hoverStyles;
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0a0d14]/85 font-grotesk text-foreground backdrop-blur-md">
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 md:px-8 lg:px-12">
        <Link
          href="#home"
          onClick={handleAnchorClick('home')}
          className="flex items-center gap-2 text-base font-bold tracking-[-0.04em] md:text-lg"
        >
          <span className="h-2 w-2 bg-[#00f2fe] shadow-[0_0_12px_rgba(0,242,254,.8)]" />
          BIZLOOM
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          <Link href="#services" onClick={handleAnchorClick('services')} className={getLinkClass('services')}>Services</Link>
          <Link href="#process" onClick={handleAnchorClick('process')} className={getLinkClass('process')}>Process</Link>
          <Link href="#projects" onClick={handleAnchorClick('projects')} className={getLinkClass('projects')}>Work</Link>
          <Link href="#pricing" onClick={handleAnchorClick('pricing')} className={getLinkClass('pricing')}>Pricing</Link>
          <Link href="#contact" onClick={handleAnchorClick('contact')} className={getLinkClass('contact')}>Contact</Link>
        </div>

        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={handleAnchorClick('contact', 'calendar')}
            className="gradient-button inline-block px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#061018] transition-transform hover:scale-105"
          >
            Book a launch call
          </a>
        </div>

        {/* Mobile Menu */}
        <div ref={menuRef} className="relative md:hidden">
          <Hamburger
            label="Toggle navigation menu"
            hideOutline
            toggled={isOpen}
            toggle={setOpen}
            size={22}
          />
          {isOpen && (
            <div className="absolute right-0 mt-2 w-56 border border-white/10 bg-[#121824] p-4 shadow-2xl">
              <div className="flex flex-col gap-3.5">
                <Link href="#services" onClick={handleAnchorClick('services')} className={getLinkClass('services')}>Services</Link>
                <Link href="#process" onClick={handleAnchorClick('process')} className={getLinkClass('process')}>Process</Link>
                <Link href="#projects" onClick={handleAnchorClick('projects')} className={getLinkClass('projects')}>Work</Link>
                <Link href="#pricing" onClick={handleAnchorClick('pricing')} className={getLinkClass('pricing')}>Pricing</Link>
                <Link href="#contact" onClick={handleAnchorClick('contact')} className={getLinkClass('contact')}>Contact</Link>
                <a
                  href="#contact"
                  onClick={handleAnchorClick('contact', 'calendar')}
                  className="gradient-button mt-1 px-4 py-3 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-[#061018]"
                >
                  Book a launch call
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
