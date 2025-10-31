import React from 'react';
import Spline from '@splinetool/react-spline';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative isolate" aria-label="Xendaya hero">
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/Gt5HUob8aGDxOUep/scene.splinecode" style={{ width: '100%', height: '100%' }} />
      </div>
      <div className="relative mx-auto max-w-7xl px-6" style={{ minHeight: '78vh' }}>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F1A]/40 via-[#0B0F1A]/60 to-[#0B0F1A]" aria-hidden="true" />
        <div className="relative z-10 flex min-h-[78vh] items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1C2433] bg-[#0F1422]/70 px-3 py-1 text-[11px] font-mono text-[#A1AEBD]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2FD6E3] shadow-[0_0_8px_2px] shadow-[#2FD6E3]/50" />
              Cinematic Dark Momentum
            </div>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#E6EDF6]">
              Infrastructure for intelligent value exchange
            </h1>
            <p className="mt-5 text-[#A1AEBD] text-lg leading-relaxed">
              Xendaya is a modern rails concept—secure, programmable, and fast. Designed for institutions and advanced users who value credibility over hype.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#signup" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#0B0F1A] bg-gradient-to-r from-[#2FD6E3] to-[#8A7BFF] shadow-lg shadow-[#2FD6E3]/15 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2FD6E3] focus:ring-offset-[#0B0F1A]">
                Join the early list
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#how" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#E6EDF6] border border-[#1C2433] bg-[#0F1422]/70 hover:bg-[#111827] focus:outline-none focus:ring-2 focus:ring-[#2FD6E3]">
                How it works
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
