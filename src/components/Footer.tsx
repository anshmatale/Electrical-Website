import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

export function Footer() {
  const { language, t } = useLanguage();
  const cleanWhatsappNumber = businessConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsappNumber}`;

  const quickLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'contact', label: t.nav.contact },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#142B40] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo variant="light" className="h-10 w-10 shrink-0" />
              <span className="text-base font-extrabold tracking-wide text-white leading-tight">
                {t.footer.brandName}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B8C4D0]">
              {t.footer.description}
            </p>
            <div className="mt-5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsappCta}
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:border-[#F39A24] hover:bg-[#F39A24] hover:text-[#142B40]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.footer.whatsappCta}</span>
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold tracking-widest text-[#F39A24] uppercase">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8C4D0]">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="transition-colors hover:text-[#F39A24]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-widest text-[#F39A24] uppercase">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B8C4D0]">
              {t.services.items.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('services');
                    }}
                    className="transition-colors hover:text-[#F39A24]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold tracking-widest text-[#F39A24] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#B8C4D0]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F39A24]" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8C9CAD]">
                    {t.footer.phoneLabel}
                  </span>
                  <a
                    href={`tel:${businessConfig.contact.phoneDialer}`}
                    className="font-medium text-white hover:text-[#F39A24] transition-colors"
                  >
                    {businessConfig.contact.phoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F39A24]" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8C9CAD]">
                    {t.footer.addressLabel}
                  </span>
                  <span className="font-medium text-white">
                    {businessConfig.contact.addressDisplay[language]}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-[#9AA9B8] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
