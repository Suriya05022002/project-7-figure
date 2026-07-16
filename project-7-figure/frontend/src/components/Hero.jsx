import React from 'react';

export default function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.5] animate-glow"
        style={{
          backgroundImage:
            'linear-gradient(rgba(15,15,16,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(15,15,16,0.055) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse at 55% 30%, black 60%, transparent 88%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at 55% 30%, black 60%, transparent 88%)',
        }}
      />
      {/* Animated glow effects */}
      <div className="absolute top-16 right-[10%] w-[900px] h-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,183,197,0.55),rgba(255,214,203,0.35)_35%,transparent_70%)] blur-3xl pointer-events-none animate-float" />
      <div className="absolute -top-24 left-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,222,222,0.5),transparent_70%)] blur-3xl pointer-events-none stagger-1 animate-float" />
      <div className="absolute top-[38%] right-[30%] w-[520px] h-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,192,190,0.35),transparent_70%)] blur-3xl pointer-events-none stagger-2 animate-float" />

      <div className="relative max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 backdrop-blur px-4 py-1.5 text-[12px] tracking-[0.18em] uppercase text-neutral-700 animate-fadeInDown">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75 animate-ping" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-rose-600" />
          </span>
           Premium Placement Program By GR Networks
        </div>

        <h1 className="mt-4 font-serif text-[#0f0f10] tracking-[-0.02em] leading-[1] text-[48px] md:text-[68px] lg:text-[82px] max-w-[900px] animate-fadeInUp stagger-1">
          A career worthy of
          <br />
          <span className="italic bg-gradient-to-br from-[#1a0509] via-[#5a0817] to-[#a41230] bg-clip-text text-transparent">
            seven figures.
          </span>
        </h1>

        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.65] text-neutral-700 animate-fadeInUp stagger-2">
          An invitation-only, one-month transformation for ambitious IT professionals. Master the
          in-demand stack, refine your pitch, and land an offer letter from a top MNC in{' '}
          <span className="text-[#0f0f10] font-semibold">30–45 days</span> — guaranteed.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4 animate-fadeInUp stagger-3">
          <a
            href="#apply"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#apply')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-white text-[15px] font-medium bg-gradient-to-b from-[#e5143c] to-[#a80a24] shadow-[0_18px_40px_-14px_rgba(210,16,52,0.65)] hover:shadow-[0_22px_46px_-14px_rgba(210,16,52,0.8)] hover:-translate-y-1 transition-all duration-300"
          >
            Claim Your Seat
            <span className="text-[16px] group-hover:translate-x-1 transition-transform">→</span>
          </a>

          <a
            href="#framework"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#framework')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] text-[#0f0f10] bg-white/70 backdrop-blur border border-black/10 hover:border-[#e11d48] hover:bg-white hover:shadow-lg transition-all duration-300"
          >
            See The Framework
          </a>
        </div>

       
        <div className="mt-16 max-w-[760px] animate-fadeInUp stagger-4">
          <div className="rounded-[18px] border border-black/10 bg-white/60 backdrop-blur-md px-6 py-8 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 shadow-[0_20px_60px_-30px_rgba(15,15,16,0.22)] hover:shadow-[0_30px_80px_-20px_rgba(15,15,16,0.3)] transition-all duration-300 text-center md:text-left">
            <Stat number="100%" label="Placement Guarantee" />
            <div className="border-t md:border-t-0 md:border-l border-black/5 pt-6 md:pt-0 md:pl-6">
              <Stat number="30–45" label="Days To Offer Letter" />
            </div>
            <div className="border-t md:border-t-0 md:border-l border-black/5 pt-6 md:pt-0 md:pl-6">
              <Stat number="10" label="Candidates / Month" />
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center text-[11px] tracking-[0.35em] text-neutral-500 animate-fadeInUp stagger-5">
          <span>SCROLL</span>
          <div className="mt-2 h-8 w-px bg-gradient-to-b from-neutral-400 to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }) {
  return (
    <div className="flex flex-col items-center md:items-start">
      <div className="font-serif text-[#0f0f10] text-[40px] md:text-[48px] leading-none tracking-tight">
        {number.includes('%') ? (
          <>
            {number.replace('%', '')}
            <span className="text-[24px] md:text-[28px] align-top">%</span>
          </>
        ) : (
          number
        )}
      </div>

      <div className="mt-3 text-[10px] tracking-[0.22em] uppercase text-neutral-500 leading-snug">
        {label}
      </div>
    </div>
  );
}