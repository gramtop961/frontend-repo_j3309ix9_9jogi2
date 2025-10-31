import React from 'react';

export default function SignupSection() {
  return (
    <section id="signup" className="relative py-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-2xl border border-[#1C2433] bg-[#0F1422]/80 backdrop-blur p-8 shadow-[0_8px_30px_rgb(0,0,0,0.25)]">
          <div className="grid gap-6 md:grid-cols-[1.2fr,0.8fr] items-center">
            <div>
              <h4 className="text-[#E6EDF6] text-2xl font-semibold tracking-tight">Request early access</h4>
              <p className="mt-2 text-[#A1AEBD]">We're opening a small intake for credible partners. Share a contact and we'll reach out with next steps.</p>
            </div>
            <form className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3" onSubmit={(e) => e.preventDefault()} aria-label="Signup form">
              <label className="sr-only" htmlFor="email">Work email</label>
              <input id="email" type="email" required placeholder="Work email"
                className="h-11 w-full rounded-full border border-[#1C2433] bg-[#0F1422] px-4 text-sm text-[#E6EDF6] placeholder-[#6B7A90] focus:outline-none focus:ring-2 focus:ring-[#2FD6E3]" />
              <button type="submit" className="h-11 rounded-full px-5 text-sm font-semibold text-[#0B0F1A] bg-gradient-to-r from-[#2FD6E3] to-[#8A7BFF] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2FD6E3] focus:ring-offset-[#0B0F1A]">Join list</button>
            </form>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-[#6B7A90]">No spam. We respect privacy and only contact with relevant updates.</p>
      </div>
      <footer className="mt-16 border-t border-[#1C2433]">
        <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[#6B7A90] text-sm">© {new Date().getFullYear()} Xendaya LLC</div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-[#A1AEBD] hover:text-[#E6EDF6]">Privacy</a>
            <a href="#" className="text-[#A1AEBD] hover:text-[#E6EDF6]">Terms</a>
            <a href="#" className="text-[#A1AEBD] hover:text-[#E6EDF6]">Contact</a>
          </div>
        </div>
      </footer>
    </section>
  );
}
