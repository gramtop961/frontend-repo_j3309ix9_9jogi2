import React from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import ContentSections from './components/ContentSections';
import SignupSection from './components/SignupSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1A] text-[#E6EDF6] antialiased">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(1200px_600px_at_80%_-10%,rgba(47,214,227,0.08),transparent),radial-gradient(900px_500px_at_10%_-10%,rgba(138,123,255,0.06),transparent)]" aria-hidden="true" />
      <Navigation />
      <main>
        <HeroSection />
        <ContentSections />
        <SignupSection />
      </main>
    </div>
  );
}
