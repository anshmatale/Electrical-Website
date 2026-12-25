import { Cog, Disc, ShieldCheck, Droplets, CheckCircle2 } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export function AboutSection() {
  const { t } = useLanguage();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const highlights = [
    { icon: Cog, label: t.about.highlights.rewinding },
    { icon: Disc, label: t.about.highlights.bearing },
    { icon: ShieldCheck, label: t.about.highlights.maintenance },
    { icon: Droplets, label: t.about.highlights.pump },
  ];

  const stats = [
    { value: businessConfig.stats.yearsOfExperience, label: t.about.stats.experienceLabel },
    { value: businessConfig.stats.motorsRepaired, label: t.about.stats.motorsLabel },
    { value: businessConfig.stats.satisfiedCustomers, label: t.about.stats.customersLabel },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className={`bg-white py-18 sm:py-24 border-b border-[#142B40]/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Realistic Workshop Photograph */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-[#142B40]/10 bg-[#142B40] shadow-lg">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={businessConfig.images.about}
                  alt={t.about.imageAlt}
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-103"
                  loading="lazy"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto rounded-lg border border-white/15 bg-[#142B40]/90 px-4 py-2.5 backdrop-blur-xs">
                <div className="flex items-center gap-2.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#F39A24]" />
                  <span className="text-xs font-bold tracking-wide text-white sm:text-sm">
                    {t.about.workshopBadge}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Experience, Highlights & Editable Stats */}
          <div className="lg:col-span-6">
            <p className="text-xs font-bold tracking-widest text-[#F39A24] uppercase sm:text-sm">
              {t.about.eyebrow}
            </p>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#142B40] sm:text-3xl lg:text-4xl leading-tight">
              {t.about.heading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#687887] sm:text-[1.0625rem]">
              {t.about.description}
            </p>

            {/* Four Expertise Highlights */}
            <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 rounded-xl border border-[#142B40]/10 bg-[#F5F6F7] p-4 transition-colors hover:border-[#F39A24]/50"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#142B40] text-[#F39A24]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-bold text-[#202A33] leading-snug">{label}</span>
                </div>
              ))}
            </div>

            {/* Highlighted Statement */}
            <div className="mt-7 rounded-r-xl border-l-4 border-[#F39A24] bg-[#142B40]/5 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#F39A24]" />
                <p className="text-sm font-bold text-[#142B40] sm:text-base">{t.about.statement}</p>
              </div>
            </div>

            {/* Editable Placeholder Statistics */}
            <div className="mt-8 border-t border-[#142B40]/10 pt-6">
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#142B40]/10 bg-[#F5F6F7] px-3 py-4 text-center"
                  >
                    <div className="text-xl font-extrabold text-[#142B40] sm:text-2xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#687887] leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2.5 text-[11px] font-medium text-[#687887]">{t.about.statsNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
