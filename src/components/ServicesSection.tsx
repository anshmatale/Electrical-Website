import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Cog,
  Disc,
  Droplets,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import type { ServiceId, ServiceTranslation } from '../i18n/translations';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceId: ServiceId) => void;
}

const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  rewinding: Cog,
  bearing: Disc,
  maintenance: Wrench,
  pump: Droplets,
};

const SERVICE_IMAGES: Record<ServiceId, string> = {
  rewinding: businessConfig.images.services.rewinding,
  bearing: businessConfig.images.services.bearing,
  maintenance: businessConfig.images.services.maintenance,
  pump: businessConfig.images.services.pump,
};

export function ServicesSection({ onSelectServiceForEnquiry }: ServicesSectionProps) {
  const { t } = useLanguage();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [activeServiceId, setActiveServiceId] = useState<ServiceId | null>(null);

  const activeService: ServiceTranslation | undefined = activeServiceId
    ? t.services.items.find((item) => item.id === activeServiceId)
    : undefined;

  useEffect(() => {
    if (!activeServiceId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveServiceId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeServiceId]);

  const scrollToContact = (serviceId?: ServiceId) => {
    if (serviceId) {
      onSelectServiceForEnquiry(serviceId);
    }
    setActiveServiceId(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      ref={ref}
      className={`bg-[#F5F6F7] py-18 sm:py-24 border-b border-[#142B40]/10 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#F39A24] uppercase sm:text-sm">
            {t.services.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#142B40] sm:text-4xl">
            {t.services.heading}
          </h2>
          <p className="mt-3 text-base font-medium text-[#687887] sm:text-lg">
            {t.services.subtitle}
          </p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F39A24]" />
        </div>

        {/* 4 Service Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {t.services.items.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const imageSrc = SERVICE_IMAGES[service.id];

            return (
              <article
                key={service.id}
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#142B40]/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F39A24]/50 hover:shadow-lg"
              >
                {/* Consistent Image Ratio with Hover Zoom */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#142B40]">
                  <img
                    src={imageSrc}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-108"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B40]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-md bg-[#142B40]/90 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#F39A24] uppercase backdrop-blur-xs">
                    {service.code}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#142B40]/10 bg-[#F5F6F7] text-[#142B40] transition-colors group-hover:bg-[#142B40] group-hover:text-[#F39A24]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold tracking-tight text-[#142B40] sm:text-lg leading-snug pt-0.5">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#687887]">
                    {service.description}
                  </p>

                  <div className="mt-6 border-t border-[#142B40]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveServiceId(service.id)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#142B40] transition-colors hover:text-[#F39A24] focus:outline-none focus-visible:underline cursor-pointer"
                    >
                      <span>{service.learnMore}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-xl bg-[#142B40] px-6 py-8 text-center shadow-md sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-lg font-bold text-white sm:text-xl">
              {t.services.bottomCtaPrompt}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => scrollToContact()}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-lg bg-[#F39A24] px-6 py-3.5 text-sm font-extrabold tracking-wide text-[#142B40] shadow-sm transition-colors hover:bg-[#ffaa3b] focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          >
            <span>{t.services.bottomCtaButton}</span>
            <ArrowRight className="h-4 w-4 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Service Details Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#142B40]/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveServiceId(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[#142B40]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#142B40]">
              <img
                src={SERVICE_IMAGES[activeService.id]}
                alt={activeService.imageAlt}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#142B40]/90 via-[#142B40]/30 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveServiceId(null)}
                aria-label={t.services.modalClose}
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#142B40]/85 text-white hover:bg-[#F39A24] hover:text-[#142B40] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-5 right-5">
                <span className="text-xs font-bold tracking-wider text-[#F39A24] uppercase">
                  {activeService.code}
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-0.5 text-xl font-extrabold text-white sm:text-2xl"
                >
                  {activeService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-sm leading-relaxed text-[#202A33] sm:text-base">
                {activeService.details.overview}
              </p>

              <h4 className="mt-6 text-xs font-extrabold tracking-wider text-[#142B40] uppercase">
                {activeService.details.scopeTitle}
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeService.details.scopeItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#687887]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F39A24] stroke-[2.5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-xl border border-[#142B40]/10 bg-[#F5F6F7] p-4">
                <p className="text-xs font-bold tracking-wider text-[#142B40] uppercase">
                  {activeService.details.applicationsTitle}
                </p>
                <p className="mt-1 text-sm text-[#687887]">
                  {activeService.details.applications}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setActiveServiceId(null)}
                  className="rounded-lg border border-[#142B40]/20 px-4 py-2.5 text-sm font-semibold text-[#687887] hover:bg-[#F5F6F7] cursor-pointer"
                >
                  {t.services.modalClose}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToContact(activeService.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F39A24] px-5 py-2.5 text-sm font-extrabold text-[#142B40] hover:bg-[#ffaa3b] cursor-pointer"
                >
                  <span>{activeService.details.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
