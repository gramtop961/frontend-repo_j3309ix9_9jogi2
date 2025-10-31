import React from 'react';
import { Rocket, Shield, BarChart3 } from 'lucide-react';

export default function Navigation() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-[#0F1422]/60 bg-[#0F1422]/80 border-b border-[#1C2433]" role="banner">
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between" aria-label="Primary">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#2FD6E3]/20 to-[#8A7BFF]/20 border border-[#1C2433] grid place-items-center">
            <Rocket className="h-5 w-5 text-[#E6EDF6]" />
          </div>
          <div className="font-semibold tracking-tight text-[#E6EDF6] text-lg">Xendaya</div>
          <span className="ml-2 px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#111827] text-[#A1AEBD] border border-[#1C2433]">LLC</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#how" className="text-[#A1AEBD] hover:text-[#E6EDF6] transition-colors">How it works</a>
          <a href="#benefits" className="text-[#A1AEBD] hover:text-[#E6EDF6] transition-colors">Benefits</a>
          <a href="#roadmap" className="text-[#A1AEBD] hover:text-[#E6EDF6] transition-colors">Roadmap</a>
        </div>
        <div className="flex items-center gap-3">
          <button className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[#0B0F1A] bg-gradient-to-r from-[#2FD6E3] to-[#8A7BFF] shadow-lg shadow-[#2FD6E3]/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2FD6E3] focus:ring-offset-[#0B0F1A]">
            <Shield className="h-4 w-4" />
            Request access
          </button>
          <button aria-label="Open" className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1C2433] bg-[#0F1422] text-[#A1AEBD] hover:text-[#E6EDF6] focus:outline-none focus:ring-2 focus:ring-[#2FD6E3]">
            <BarChart3 className="h-5 w-5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
