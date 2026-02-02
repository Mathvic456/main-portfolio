'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, Palette } from 'lucide-react';

const teamMembers = [
  {
    name: 'Victor Matthew',
    role: 'Creative Frontend Developer ',
    bio: 'With 3+ years in frontend development, Victor specializes in crafting visually stunning and highly interactive web and mobile experiences. His passion lies in bridging the gap between design and technology.',
    skills: ['Frontend Development', 'React/Next.js', 'Reactnative/Expo', 'Solution Architecture/Design'],
    icon: Palette,
    index: 0,
  },
  {
    name: 'Omelihunna Iheanacho',
    role: 'Lead Developer & Software Engineer',
    bio: 'Full-stack engineer with deep expertise in modern web technologies. Jordan builds scalable, performant solutions that bring designs to life with precision.',
    skills: ['Full-Stack Development', 'React/Next.js', 'Backend Systems', 'DevOps'],
    icon: Code2,
    index: 1,
  },
  {
    name: 'Godswill Ogbe',
    role: 'Mobile App Developer',
    bio: 'With great passion for mobile engineering and design, Godswill builds scalable and security trusted mobile applications.',
    skills: ['Mobile Development, React Native', 'UI/UX Design', 'API Integration', 'Performance Optimization'],
    icon: Code2,
    index: 1,
  },
];

function TeamCard({
  member,
  delay,
}: {
  member: (typeof teamMembers)[0];
  delay: number;
}) {
  const [isInView, setIsInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const Icon = member.icon;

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
      className={`transition-all duration-500 ${
        member.index === 0 ? 'animate-slide-in-left' : 'animate-slide-in-right'
      } ${isInView ? 'opacity-100' : 'opacity-0'}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`p-8 md:p-10 border-2 rounded-xl transition-all duration-500 ${
          isHovered
            ? 'border-foreground bg-secondary/60 shadow-lg'
            : 'border-border bg-card'
        }`}
      >
        {/* Icon header */}
        <div
          className={`w-16 h-16 rounded-lg mb-6 flex items-center justify-center transition-all duration-500 ${
            isHovered
              ? 'bg-foreground text-background scale-110'
              : 'bg-secondary text-foreground'
          }`}
        >
          <Icon className="w-8 h-8" />
        </div>

        <h3 className="text-2xl md:text-2xl font-bold mb-1">{member.name}</h3>
        <p className="text-sm text-muted-foreground mb-4 font-semibold uppercase tracking-wider">
          {member.role}
        </p>

        <div className="h-1 w-12 bg-foreground rounded-full mb-4"></div>

        <p className="text-muted-foreground mb-8 leading-relaxed text-sm md:text-base">
          {member.bio}
        </p>

        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Core Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-all duration-300 ${
                  isHovered
                    ? 'bg-foreground text-background'
                    : 'bg-secondary text-foreground border border-border'
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Top accent line */}
        <div
          className={`h-1 bg-gradient-to-r from-foreground to-muted-foreground rounded-full transition-all duration-500 origin-left ${
            isHovered ? 'scale-x-100' : 'scale-x-0'
          }`}
        ></div>
      </div>
    </div>
  );
}

export function Team() {
  return (
    <section id="team" className="py-20 md:py-32 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-6xl font-bold mb-4 md:mb-6">
            Meet the Team
          </h2>
          <div className="h-1 w-20 bg-foreground rounded-full mb-6"></div>
          <p className="text-muted-foreground text-base md:text-lg max-w-3xl leading-relaxed">
            Three specialists united by a shared vision: creating exceptional digital
            experiences that make an impact. Together, design and development form a
            powerful partnership.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {teamMembers.map((member, idx) => (
            <TeamCard key={member.name} member={member} delay={idx * 150} />
          ))}
        </div>

        {/* Stats section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-20 pt-12 border-t-2 border-border">
          {[
            { number: '15+', label: 'Years Combined' },
            { number: '50+', label: 'Projects Delivered' },
            { number: '100%', label: 'Client Satisfaction' },
            { number: '24h', label: 'Response Time' },
          ].map((stat) => (
            <div key={stat.label} className="text-center animate-fade-in">
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
