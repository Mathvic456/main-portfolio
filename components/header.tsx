'use client';

import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Header() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const isDarkMode = document.documentElement.classList.toggle('dark');
    setIsDark(isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  };

  const closeMenu = () => setMenuOpen(false);

  if (!mounted) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 animate-fade-in">
      <nav className="flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-lg bg-background/90 border-b-2 border-border">
        <a href="#home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 bg-foreground rounded-lg flex items-center justify-center">
            <span className="text-background font-bold text-sm">SC</span>
          </div>
          <span className="font-bold text-base md:text-lg hidden sm:inline">Studio Collective</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-12">
          <div className="flex gap-8 text-sm">
            <a
              href="#home"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
            >
              Home
            </a>
            <a
              href="#team"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
            >
              Team
            </a>
            <a
              href="#projects"
              className="text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium"
            >
              Projects
            </a>
          </div>

          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-secondary rounded-lg transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-secondary rounded-lg transition-colors duration-300"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 hover:bg-secondary rounded-lg transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-background border-b-2 border-border backdrop-blur-md">
          <div className="px-6 py-4 space-y-3">
            <a
              href="#home"
              onClick={closeMenu}
              className="block text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
            >
              Home
            </a>
            <a
              href="#team"
              onClick={closeMenu}
              className="block text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
            >
              Team
            </a>
            <a
              href="#projects"
              onClick={closeMenu}
              className="block text-muted-foreground hover:text-foreground transition-colors duration-300 font-medium py-2"
            >
              Projects
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
