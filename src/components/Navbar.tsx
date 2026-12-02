'use client';

import Link from 'next/link';
import React, { useState, useEffect } from 'react'
import { Sling as Hamburger } from 'hamburger-react'

function Navbar() {
  const hoverStyles =
    'transition-colors hover:text-secondary hover:underline hover:underline-offset-4'

  const [isOpen, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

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
      const sections = ['home', 'services', 'process', 'projects', 'testimonials', 'contact']
      const scrollPosition = window.scrollY + 100 // offset for navbar height

      sections.forEach(section => {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // initial check

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getLinkClass = (section: string) => {
    return activeSection === section
      ? `${hoverStyles} text-secondary px-1 underline underline-offset-4 text-[15px]`
      : hoverStyles
  }

  return (
    <nav className='fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#0a0d14]/80 font-grotesk text-foreground backdrop-blur-md'>

      <div className='max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12 py-4 flex items-center justify-between'>
        <Link href='#home' className='flex items-center gap-2 text-base font-bold tracking-[-0.04em] md:text-lg'><span className='h-2 w-2 bg-[#00f2fe] shadow-[0_0_12px_rgba(0,242,254,.8)]' />DEVLOOM</Link>
        <div className='hidden md:flex items-center gap-5 font-heading-400'>
          <Link href='#services' onClick={handleAnchorClick('services')} className={getLinkClass('services')}>Services</Link>
          <Link href='#process' onClick={handleAnchorClick('process')} className={getLinkClass('process')}>Process</Link>
          <Link href='#projects' onClick={handleAnchorClick('projects')} className={getLinkClass('projects')}>Work</Link>
          <Link href='#contact' onClick={handleAnchorClick('contact')} className={getLinkClass('contact')}>Contact</Link>
        </div>

        <div className='hidden md:block'>
          <a href='#contact' onClick={handleAnchorClick('contact', 'calendar')} className='gradient-button px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#061018] transition-transform hover:scale-105'>Book a teardown</a>
        </div>

        {/* Mobile Menu */}
        <details className='md:hidden relative'>
          <summary className='list-none cursor-pointer rounded-sm p-1'>
            <Hamburger
              hideOutline
              toggled={isOpen}
              toggle={setOpen}
              size={24}
            />
          </summary>
          <div className='absolute right-0 mt-2 w-52 border border-white/10 bg-[#121824] p-3 shadow-2xl'>
            <div className='flex flex-col gap-3 font-heading text-sm'>
              <Link href='#services' onClick={handleAnchorClick('services')} className={getLinkClass('services')}>Services</Link>
              <Link href='#process' onClick={handleAnchorClick('process')} className={getLinkClass('process')}>Process</Link>
              <Link href='#projects' onClick={handleAnchorClick('projects')} className={getLinkClass('projects')}>Work</Link>
              <Link href='#contact' onClick={handleAnchorClick('contact')} className={getLinkClass('contact')}>Contact</Link>
              <a href='#contact' onClick={handleAnchorClick('contact', 'calendar')} className='gradient-button px-4 py-3 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-[#061018]'>Book a teardown</a>
            </div>
          </div>
        </details>
      </div>
    </nav>
  )
}

export default Navbar;