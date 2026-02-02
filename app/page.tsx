import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Team } from '@/components/team';
import { Projects } from '@/components/projects';
import { Footer } from '@/components/footer';
import { ThemeProvider } from '@/components/theme-provider';
import { ScrollAnimations } from '@/components/scroll-animations';

export default function Home() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ScrollAnimations />
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <Hero />
        <Team />
        <Projects />
        <Footer />
      </div>
    </ThemeProvider>
  );
}
