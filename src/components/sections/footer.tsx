import React from 'react';

const FooterLogo = () => (
  <div className="flex items-center gap-2">
    <div className="w-6 h-6 bg-[#00E5FF] rounded-sm flex items-center justify-center">
      <div className="w-2 h-2 bg-black rotate-45" />
    </div>
    <span className="font-grotesk font-bold tracking-tighter text-white">DEVLOOM
      {/* <span className="text-[#00E5FF]">.</span>SYS */}
      </span>
  </div>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-[#00E5FF] transition-colors"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hover:text-[#00E5FF] transition-colors"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-white border-t border-white/10 py-12">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/5 pb-12">
          {/* Brand and Status */}
          <div className="flex flex-col gap-4">
            <FooterLogo />
            <p className="text-gray-500 text-xs max-w-xs leading-relaxed uppercase tracking-wider font-mono">
              Websites that turn visitors into sales.
            </p>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12 md:gap-24">
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Navigation</span>
              <ul className="flex flex-col gap-2 text-xs text-gray-400 font-medium">
                <li><a href="#services" className="hover:text-[#00E5FF] transition-colors">Services</a></li>
                <li><a href="#process" className="hover:text-[#00E5FF] transition-colors">Process</a></li>
                <li><a href="#projects" className="hover:text-[#00E5FF] transition-colors">Work</a></li>
                <li>
                  <a href="#contact" className="hover:text-[#00E5FF] transition-colors">Contact</a>
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">Availability</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-[#00E5FF] rounded-full animate-pulse" />
                <span className="text-[10px] text-[#ededed] font-mono uppercase">Booking new projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-12 gap-6 text-gray-500">
          <div className="text-[10px] uppercase tracking-widest font-mono">
            &copy; {currentYear} Devloom. All rights reserved.
          </div>
          
          {/* Social Icons */}
          <div className="flex items-center gap-6">
            <a href="https://github.com/hridoy667" aria-label="GitHub"><GithubIcon /></a>
            <a href="https://www.linkedin.com/in/ali-imam-hridoy-544217271/" aria-label="LinkedIn"><LinkedinIcon /></a>
            <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
            <a href="#contact" className="text-[10px] uppercase tracking-widest font-mono hover:text-[#00E5FF]">Get a Free Website Audit</a>
          </div>
        </div>

      </div>
    </footer>
  );
}