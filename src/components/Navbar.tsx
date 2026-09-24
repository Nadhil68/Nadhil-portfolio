import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight, FileText, Download } from 'lucide-react';
import { motion, useSpring } from 'motion/react';
import MagneticButton from './MagneticButton';
import MagneticNavLink from './MagneticNavLink';
import ThemeSwitcher from './ThemeSwitcher';

interface NavbarProps {
  onOpenResume?: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Magnetic spring for the logo
  const logoRef = useRef<HTMLAnchorElement>(null);
  const logoX = useSpring(0, { damping: 15, stiffness: 220, mass: 0.1 });
  const logoY = useSpring(0, { damping: 15, stiffness: 220, mass: 0.1 });

  const handleLogoMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!logoRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = logoRef.current.getBoundingClientRect();
    const deltaX = clientX - (left + width / 2);
    const deltaY = clientY - (top + height / 2);
    logoX.set(deltaX * 0.3);
    logoY.set(deltaY * 0.3);
  };

  const handleLogoMouseLeave = () => {
    logoX.set(0);
    logoY.set(0);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['work', 'about', 'skills', 'experience', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'WORK', href: '#work' },
    { label: 'ABOUT', href: '#about' },
    { label: 'SKILLS', href: '#skills' },
    { label: 'EXPERIENCE', href: '#experience' },
    { label: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-zinc-950/80 backdrop-blur-md border-b border-white/[0.07] py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Zone 1: Single text wordmark with magnetic response */}
          <motion.a
            ref={logoRef}
            href="#"
            onMouseMove={handleLogoMouseMove}
            onMouseLeave={handleLogoMouseLeave}
            style={{ x: logoX, y: logoY }}
            data-cursor-text="TOP"
            data-magnetic-nav="true"
            className="text-lg md:text-xl font-display font-bold tracking-tight text-white hover:text-amber-400 transition-colors uppercase select-none inline-block px-2 py-1 -ml-2"
          >
            NADHIL R
          </motion.a>

          {/* Zone 2: Pronounced magnetic navigation links */}
          <nav className="hidden md:flex items-center gap-4 text-xs font-mono tracking-widest text-zinc-400">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <MagneticNavLink
                  key={link.label}
                  label={link.label}
                  href={link.href}
                  isActive={isActive}
                />
              );
            })}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Subtle Theme Switcher */}
            <ThemeSwitcher variant="compact" />

            {/* Resume Button */}
            <MagneticButton
              onClick={onOpenResume}
              cursorText="RESUME"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 text-xs font-mono font-medium text-amber-300 bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 rounded-lg transition-colors whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">RESUME</span>
              <Download className="w-3 h-3 text-amber-400/70 sm:ml-0.5" />
            </MagneticButton>

            <MagneticButton
              onClick={() => {
                const el = document.getElementById('contact');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              cursorText="CONTACT"
              className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-amber-400" />
            </MagneticButton>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-400 hover:text-white cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-zinc-950/95 backdrop-blur-xl md:hidden pt-24 px-8 pb-12 flex flex-col justify-between transition-colors duration-500">
          <nav className="flex flex-col gap-6 text-xl font-display uppercase tracking-wider">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-zinc-300 hover:text-amber-400 py-2 border-b border-white/[0.05]"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume?.();
              }}
              className="text-left text-amber-400 flex items-center justify-between py-2 border-b border-white/[0.05]"
            >
              <span>VIEW RESUME (PDF)</span>
              <Download className="w-5 h-5 text-amber-400" />
            </button>
          </nav>

          <div className="space-y-4 pt-6 border-t border-white/10 text-xs font-mono text-zinc-400">
            <div className="flex items-center justify-between py-1">
              <span className="text-zinc-500 uppercase tracking-widest text-[11px]">AESTHETIC:</span>
              <ThemeSwitcher variant="full" />
            </div>
            <div>
              <span className="text-zinc-500">DIRECT: </span>
              <a href="mailto:nadhilnadhil68@gmail.com" className="text-white hover:underline">
                nadhilnadhil68@gmail.com
              </a>
            </div>
            <div>
              <span className="text-zinc-500">PHONE: </span>
              <span className="text-white">+91 7812844176</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
