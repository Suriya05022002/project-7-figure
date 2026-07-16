import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

const links = [
  { label: 'Outcomes', href: '#outcomes' },
  { label: 'Framework', href: '#framework' },
  { label: 'Eligibility', href: '#eligibility' },
  { label: 'Guarantee', href: '#guarantee' },
  { label: 'Apply', href: '#apply' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-lg border-b border-black/8 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.1)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3" onClick={(e) => handleAnchor(e, '#top')}>
          <div className="w-10 h-10 rounded-[10px] bg-[#0f0f10] text-white grid place-items-center font-serif italic text-[18px] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            7
          </div>
          <div className="leading-tight">
            <div className="font-serif tracking-wide text-[15px] text-[#0f0f10]">
              PROJECT <span className="italic">7</span> FIGURE
            </div>
            <div className="text-[10px] tracking-[0.22em] text-neutral-500 uppercase">By GR Networks</div>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => handleAnchor(e, l.href)}
             className="text-[14px] text-neutral-700 hover:text-[#e11d48] transition-all duration-300 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-gradient-to-r after:from-[#e11d48] after:to-[#b91229] hover:after:w-full after:transition-all after:duration-300"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#apply"
          onClick={(e) => handleAnchor(e, '#apply')}
         className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-medium text-[14px] text-white bg-gradient-to-b from-[#e11d48] to-[#b91229] shadow-[0_10px_24px_-8px_rgba(220,20,60,0.55)] hover:shadow-[0_14px_28px_-8px_rgba(220,20,60,0.7)] hover:-translate-y-0.5 transition-all duration-300"
        >
          Apply Now
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
        </a>
      </div>
    </header>
  );
}
