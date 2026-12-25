import { ArrowDown, ArrowRight, Phone } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden bg-[#142B40] text-white"
    >
      {/* Background Industrial Workshop Photograph */}
      <div className="absolute inset-0">
        <img
          src={businessConfig.images.hero}
          alt={t.hero.imageAlt}
          className="h-full w-full object-cover object-center scale-105"
          loading="eager"
        />
        {/* Deep Navy Overlay for crisp readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#142B40]/95 via-[#142B40]/85 to-[#142B40]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#142B40]/90 via-transparent to-[#142B40]/40" />
      </div>

      {/* Subtle Structural Grid Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#F39A24]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#F39A24]/40 bg-[#142B40]/80 px-4 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 rounded-full bg-[#F39A24]" />
            <span className="text-xs font-bold tracking-wider text-[#F39A24] uppercase sm:text-sm">
              {t.hero.eyebrow}
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
            {t.hero.heading}
          </h1>

          {/* Supporting Headline */}
          <p className="mt-4 text-xl font-semibold text-[#F39A24] sm:text-2xl lg:text-[1.65rem]">
            {t.hero.supportingHeadline}
          </p>

          {/* Description */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E8EE] sm:text-lg">
            {t.hero.description}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={`tel:${businessConfig.contact.phoneDialer}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#F39A24] px-7 py-3.5 text-sm font-extrabold tracking-wide text-[#142B40] shadow-lg transition-all hover:bg-[#ffaa3b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-base"
            >
              <Phone className="h-4.5 w-4.5 stroke-[2.5]" />
              <span>{t.hero.primaryCta}</span>
            </a>

            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border-2 border-white/35 bg-white/5 px-7 py-3.5 text-sm font-bold tracking-wide text-white backdrop-blur-xs transition-all hover:border-white hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F39A24] sm:text-base cursor-pointer"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Industries Served Bar */}
          <div className="mt-12 border-t border-white/15 pt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#A7B5C2]">
              {t.hero.industriesLabel}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {t.hero.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/90 sm:text-sm"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Animated Scroll-Down Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label={t.hero.scrollLabel}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/75 hover:text-[#F39A24] transition-colors cursor-pointer focus:outline-none"
      >
        <span className="hidden text-[11px] font-semibold uppercase tracking-widest sm:block">
          {t.hero.scrollLabel}
        </span>
        <span className="animate-scroll-indicator inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-[#142B40]/60">
          <ArrowDown className="h-4 w-4" />
        </span>
      </button>
    </section>
  );
}
