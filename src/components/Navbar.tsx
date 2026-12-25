import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

interface NavLinkItem {
  id: string;
  label: string;
}

export function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks: NavLinkItem[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'about', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.05 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 shadow-sm backdrop-blur-md border-b border-[#142B40]/10'
          : 'bg-white border-b border-[#142B40]/10'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Business Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F39A24] rounded-md"
        >
          <Logo variant="dark" className="h-10 w-10 shrink-0" />
          <div className="flex flex-col">
            <span className="text-sm font-extrabold tracking-wide text-[#142B40] sm:text-base lg:text-lg leading-tight">
              {t.nav.brandName}
            </span>
          </div>
        </a>

        {/* Right: Desktop Navigation + Language Switcher */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-1 lg:gap-2">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'text-[#142B40] bg-[#142B40]/5'
                      : 'text-[#687887] hover:text-[#142B40] hover:bg-[#142B40]/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#F39A24]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#142B40]/15 bg-[#F5F6F7] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                language === 'en'
                  ? 'bg-[#142B40] text-white shadow-xs'
                  : 'text-[#687887] hover:text-[#142B40]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`rounded-md px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                language === 'hi'
                  ? 'bg-[#142B40] text-white shadow-xs'
                  : 'text-[#687887] hover:text-[#142B40]'
              }`}
            >
              हिंदी
            </button>
          </div>
        </div>

        {/* Mobile Controls: Language Switcher + Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="inline-flex items-center rounded-lg border border-[#142B40]/15 bg-[#F5F6F7] p-0.5"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`rounded-md px-2 py-1 text-xs font-bold transition-colors cursor-pointer ${
                language === 'en' ? 'bg-[#142B40] text-white' : 'text-[#687887]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              aria-pressed={language === 'hi'}
              className={`rounded-md px-2 py-1 text-xs font-bold transition-colors cursor-pointer ${
                language === 'hi' ? 'bg-[#142B40] text-white' : 'text-[#687887]'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#142B40]/15 text-[#142B40] hover:bg-[#F5F6F7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F39A24] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#142B40]/10 bg-white px-4 pb-4 pt-2 shadow-md md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#142B40] text-white'
                      : 'text-[#202A33] hover:bg-[#F5F6F7]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-[#F39A24]" />}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
