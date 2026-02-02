'use client';

import { ArrowRight } from 'lucide-react';

export function Hero() {
  const handleStartProject = () => {
    const email = 'vmatthew727@gmail.com';
    const subject = 'Project Inquiry';
    const body = `Hi Studio Collective,

I'm interested in discussing a new project. Here are some details:

Project Name: [Your Project Name]
Timeline: [Expected Timeline]
Budget Range: [Budget Range]
Description: [Describe your project]

I look forward to hearing from you!

Best regards`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-secondary rounded-full opacity-10 blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full opacity-10 blur-3xl translate-x-1/2 translate-y-1/2"></div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center">
        <div className="animate-fade-in">
          <div className="inline-block mb-6">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest px-4 py-2 border border-border rounded-full bg-secondary/30">
              Creative Studio
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 tracking-tight">
            Transform
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground to-muted-foreground">
              Your Vision
            </span>
          </h1>
        </div>

        <p className="animate-slide-up text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
          Award-winning design and development from a two-person studio. We craft
          digital experiences that inspire, engage, and convert.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-scale-in">
          <a
            href="#projects"
            className="group px-8 py-4 bg-foreground text-background font-semibold hover-scale rounded-lg flex items-center gap-2 transition-all duration-300"
          >
            View Our Work
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <button
            onClick={handleStartProject}
            className="px-8 py-4 border-2 border-foreground text-foreground font-semibold hover:bg-foreground hover:text-background transition-all duration-300 rounded-lg"
          >
            Start a Project
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Scroll
            </span>
            <svg
              className="w-5 h-5 text-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
