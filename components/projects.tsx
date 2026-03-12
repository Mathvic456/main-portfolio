'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Medical Analysis Automation',
    description:
      'ZoeMD is an advanced AI-powered clinical assistant designed for healthcare professionals (doctors, nurses, and students) to provide instant, evidence-based answers at the point of care.',
    tags: ['React', 'Next.js', 'TypeScript', 'Chart.js'],
    year: '2025',
    link: 'https://app.zoemed.ai',
    preview: 'https://app.zoemed.ai',
  },
  {
    title: 'Islassecas Resorts',
    description:
      'Official Portal of one of the most exclusive eco-luxury resorts in the world.',
    tags: ['Design System', 'Next.js', 'Tailwind CSS', 'Vercel'],
    year: '2025',
    link: 'https://islassecas.com',
    preview: 'https://islassecas.com',
  },
  {
    title: 'Dorascribe Medical Scribe App',
    description:
      'Dorascribe is an AI-powered medical scribe application for healthcare prodessionals, offering real time transcription of consultations into structured notes and specialty documentation.',
    tags: ['React Native', 'Expo', 'AI Integration', 'Firebase'],
    year: '2024',
    link: 'https://app.dorascribe.ai',
    preview: 'https://app.dorascribe.ai',
  },
  {
    title: 'Kablux',
    description:
      'Official website of kablux nigeria. A ride hailing company/service system in nigeria aimed at redifining riding standards in nigeria.',
    tags: ['Design System', 'Next.js', 'Tailwind CSS', 'Vercel'],
    year: '2025',
    link: 'https://kabluxe.com',
    preview: 'https://kabluxe.com',
  },
  {
    title: 'Avenue Suites',
    description:
      'Official website of Avenue suites. ',
    tags: ['Design System', 'Next.js', 'Tailwind CSS', 'Vercel'],
    year: '2025',
    link: 'https://avenue-suites-one.vercel.app',
    preview: 'https://avenue-suites-one.vercel.app',
  },
  {
    title: 'TAR Foundation',
    description:
      'Official website of Trauma and Addiction Recovery (TAR) Foundation. ',
    tags: ['Design System', 'Next.js', 'Tailwind CSS', 'Vercel'],
    year: '2025',
    link: 'https://mind-heal-ngo.vercel.app',
    preview: 'https://mind-heal-ngo.vercel.app',
  },
  {
    title: 'LuxuryByEsta e-Commerce',
    description:
      'An e-commerce platform built specifically for customers.',
    tags: ['Next.js', 'TypeScript', 'Stripe Integration', 'Vercel'],
    year: '2026',
    link: 'https://v0-apex-ecommerce.vercel.app/',
    preview: 'https://v0-apex-ecommerce.vercel.app/',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group transition-all duration-500 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => {
        setIsHovered(true);
        setShowPreview(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setShowPreview(false);
      }}
    >
      {/* Preview section */}
      <div
        className={`relative mb-4 overflow-hidden bg-secondary rounded-xl border border-border transition-all duration-500 ${
          showPreview ? 'h-48 opacity-100 border-foreground' : 'h-0 opacity-0'
        }`}
      >
        <iframe
          src={project.preview}
          className="w-full h-full border-0 pointer-events-none"
          title={`${project.title} Preview`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Project card */}
      <div
        className={`p-6 md:p-8 border-2 rounded-xl transition-all duration-500 cursor-pointer ${
          isHovered
            ? 'border-foreground bg-secondary/60 shadow-lg'
            : 'border-border bg-card'
        }`}
      >
        <div className="flex items-start justify-between mb-4">
          <span className="text-xs md:text-sm text-muted-foreground font-semibold uppercase tracking-wider">
            {project.year}
          </span>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-secondary hover:bg-foreground hover:text-background transition-all duration-300"
            aria-label="Open project"
          >
            <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
          </a>
        </div>

        <h3 className="text-xl md:text-2xl font-bold mb-3 group-hover:translate-x-2 transition-transform duration-300">
          {project.title}
        </h3>

        <p className="text-muted-foreground mb-6 leading-relaxed text-sm md:text-base">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-md text-xs font-medium transition-all duration-300 ${
                isHovered
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-foreground border border-border'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Top border animation */}
      <div
        className={`h-1 bg-gradient-to-r from-foreground to-muted-foreground rounded-full transition-all duration-500 origin-left ${
          isHovered ? 'scale-x-100' : 'scale-x-0'
        }`}
      ></div>
    </div>
  );
}

export function Projects() {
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
    <section id="projects" className="py-20 md:py-32 px-6 md:px-12 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6">
            Featured Work
          </h2>
          <div className="h-1 w-20 bg-foreground rounded-full mb-6"></div>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl leading-relaxed">
            A selection of projects we've completed together. Each one represents our
            commitment to quality, innovation, and user-centric design. Hover to see
            live previews.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>

        <div className="mt-20 pt-12 border-t-2 border-border">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Ready to start something amazing?
              </h3>
              <p className="text-muted-foreground">
                Let's collaborate on your next project.
              </p>
            </div>
            <button
              onClick={handleStartProject}
              className="px-8 py-4 bg-foreground text-background font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-lg whitespace-nowrap"
            >
              Start a Project
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
