import React from 'react';
import { Shield, Zap, BarChart3, Network } from 'lucide-react';

function Pillar({ icon: Icon, title, desc }) {
  return (
    <div className="rounded-xl border border-[#1C2433] bg-[#0F1422]/70 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.25)]">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[#2FD6E3]/15 to-[#8A7BFF]/15 grid place-items-center">
          <Icon className="h-5 w-5 text-[#E6EDF6]" />
        </div>
        <h3 className="text-[#E6EDF6] font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="mt-3 text-sm text-[#A1AEBD]">{desc}</p>
    </div>
  );
}

export default function ContentSections() {
  return (
    <section className="relative" id="how">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-4">
          <Pillar icon={Shield} title="Verified Security" desc="Defense-in-depth assumptions, encrypted channels, and auditable interfaces by default." />
          <Pillar icon={Zap} title="Deterministic Speed" desc="Low-latency pathways with predictable settlement windows under load." />
          <Pillar icon={BarChart3} title="Programmable Controls" desc="Policy rails and observability primitives for institutional governance." />
          <Pillar icon={Network} title="Interoperable" desc="Modular by design—speaks to existing systems without brittle adapters." />
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2" id="benefits">
          <div className="rounded-2xl border border-[#1C2433] bg-gradient-to-b from-[#0F1422] to-[#0B0F1A] p-8">
            <h3 className="text-[#E6EDF6] text-xl font-semibold tracking-tight">Built for Institutions</h3>
            <ul className="mt-4 space-y-3 text-[#A1AEBD]">
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#2FD6E3]" />Granular permissions, role isolation, and audit trails.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#2FD6E3]" />Resilient failover paths with consistent SLOs.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#2FD6E3]" />Compliance-ready logging with exportable evidence.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#1C2433] bg-gradient-to-b from-[#0F1422] to-[#0B0F1A] p-8">
            <h3 className="text-[#E6EDF6] text-xl font-semibold tracking-tight">Designed for Advanced Users</h3>
            <ul className="mt-4 space-y-3 text-[#A1AEBD]">
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#8A7BFF]" />Readable APIs and deterministic behaviors—no surprises.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#8A7BFF]" />Clear failure modes with actionable diagnostics.</li>
              <li className="flex items-start gap-3"><span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#8A7BFF]" />Privacy-respecting defaults with control at the edges.</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 rounded-2xl border border-[#1C2433] bg-gradient-to-r from-[#0F1422] via-[#0B0F1A] to-[#0F1422] p-8">
          <div className="grid gap-8 lg:grid-cols-3 items-center">
            <div className="lg:col-span-2">
              <h4 className="text-[#E6EDF6] text-2xl font-semibold tracking-tight">A pragmatic opportunity</h4>
              <p className="mt-3 text-[#A1AEBD]">The market is shifting toward credible systems: transparent, observable, and built to integrate. Xendaya focuses on that layer—reliable rails that compound utility.</p>
            </div>
            <div className="lg:justify-self-end">
              <a href="#signup" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-[#0B0F1A] bg-gradient-to-r from-[#2FD6E3] to-[#8A7BFF] shadow-lg shadow-[#2FD6E3]/15 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2FD6E3] focus:ring-offset-[#0B0F1A]">Explore early access</a>
            </div>
          </div>
        </div>

        <div className="mt-16" id="roadmap">
          <h3 className="text-[#E6EDF6] text-xl font-semibold tracking-tight">Roadmap</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-4">
            {[
              { k: 'Q1', t: 'Foundations', d: 'Core primitives, security review, and environment hardening.' },
              { k: 'Q2', t: 'Pilot Cohort', d: 'Institutional pilots with observability baselines.' },
              { k: 'Q3', t: 'Interops', d: 'Adapters for major systems with guarded handshakes.' },
              { k: 'Q4', t: 'Generalized APIs', d: 'Stabilized interfaces and broader access.' },
            ].map((s) => (
              <div key={s.k} className="rounded-xl border border-[#1C2433] bg-[#0F1422]/70 p-5">
                <div className="text-[11px] font-mono text-[#6B7A90]">{s.k}</div>
                <div className="mt-1 text-[#E6EDF6] font-semibold">{s.t}</div>
                <div className="mt-2 text-sm text-[#A1AEBD]">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
