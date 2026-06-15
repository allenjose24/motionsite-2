import React from 'react';

export default function App() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      
      {/* FULLSCREEN LOOPING BACKGROUND VIDEO */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 select-none pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
      />

      {/* NAVIGATION BAR LAYOUT */}
      <header className="relative z-10 w-full">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">
          {/* Logo element */}
          <a 
            href="#" 
            className="text-3xl tracking-tight text-foreground select-none"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Velorah<sup className="text-xs ml-0.5">®</sup>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-medium text-foreground transition-colors">
              Home
            </a>
            <a href="#studio" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Studio
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#journal" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Journal
            </a>
            <a href="#reach-us" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Reach Us
            </a>
          </div>

          {/* Liquid Glass Nav Button */}
          <div>
            <button className="liquid-glass rounded-full px-6 py-2.5 text-sm font-medium text-foreground transition-transform duration-200 hover:scale-[1.03] cursor-pointer">
              Begin Journey
            </button>
          </div>
        </nav>
      </header>

      {/* VETICALLY CENTERED CINEMATIC HERO MAIN */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 min-h-[calc(100vh-88px)] max-w-7xl mx-auto">
        
        {/* Animated Headline Typography */}
        <h1 
          className="text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-5xl font-normal text-foreground animate-fade-rise"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Where <em className="not-italic text-muted-foreground">dreams</em> rise <em className="not-italic text-muted-foreground">through the silence.</em>
        </h1>

        {/* Minimal Subtext block */}
        <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed font-normal animate-fade-rise-delay">
          We're designing tools for deep thinkers, bold creators, and quiet rebels. 
          Amid the chaos, we build digital spaces for sharp focus and inspired work.
        </p>

        {/* Center Screen Hero Action Trigger */}
        <button className="liquid-glass rounded-full px-14 py-5 text-base font-medium text-foreground mt-12 transition-transform duration-200 hover:scale-[1.03] cursor-pointer animate-fade-rise-delay-2">
          Begin Journey
        </button>

      </main>
    </div>
  );
}