import React from 'react';
import Image from 'next/image';
import logoIcon from '../../app/icon.png';

const FooterLogo = () => (
  <div className="flex items-center gap-2.5">
    <Image
      src={logoIcon}
      alt="Bizloom logo"
      width={28}
      height={28}
      className="h-7 w-7 rounded-md object-contain"
    />
    <span className="font-grotesk font-bold tracking-tighter text-white">BIZLOOM</span>
  </div>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="hover:text-[#00f2fe] transition-colors" aria-hidden="true">
    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5V10H7v3h2.8v8h3.7z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-[#00E5FF] transition-colors"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-background text-white border-t border-white/10 py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/5 pb-12">
          {/* Brand and Status */}
          <div className="flex flex-col gap-4">
            <FooterLogo />
            <p className="text-slate-400 text-xs max-w-xs leading-relaxed uppercase tracking-wider font-mono">
              Your all in one business solution
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Navigation</span>
              <ul className="flex flex-col gap-2 text-xs text-slate-300 font-medium">
                <li><a href="#services" className="hover:text-[#00f2fe] transition-colors">Services</a></li>
                <li><a href="#process" className="hover:text-[#00f2fe] transition-colors">Process</a></li>
                <li><a href="#projects" className="hover:text-[#00f2fe] transition-colors">Work</a></li>
                <li>
                  <a href="#contact" className="hover:text-[#00f2fe] transition-colors">Contact</a>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Availability</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00f2fe] rounded-full animate-pulse" />
                <span className="text-[10px] text-[#ededed] font-mono uppercase">Booking new projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-12 gap-6 text-slate-400">
          <div className="text-[10px] uppercase tracking-widest font-mono">
            &copy; {currentYear} Bizloom. All rights reserved.
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a href="https://www.facebook.com/profile.php?id=61597356051954" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href="https://www.linkedin.com/in/ali-imam-hridoy-544217271/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
            <a href="#contact" className="text-[10px] uppercase tracking-widest font-mono hover:text-[#00f2fe]">Book a Launch Call</a>
          </div>
        </div>

      </div>
    </footer>
  );
}