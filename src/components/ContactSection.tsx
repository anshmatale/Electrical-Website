import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import type { ServiceId } from '../i18n/translations';

interface ContactSectionProps {
  selectedService: ServiceId | '';
}

type ServiceOptionValue = ServiceId | 'other' | '';

interface FormErrors {
  fullName?: string;
  mobile?: string;
  service?: string;
  message?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'template-success'; whatsappMessageUrl: string }
  | { status: 'webhook-success' }
  | { status: 'error' };

export function ContactSection({ selectedService }: ContactSectionProps) {
  const { language, t } = useLanguage();
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState<ServiceOptionValue>(selectedService);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [selectedService]);

  const cleanWhatsappNumber = businessConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const baseWhatsappUrl = `https://wa.me/${cleanWhatsappNumber}`;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim()) {
      nextErrors.fullName = t.contact.form.validation.nameRequired;
    }

    const digitsOnly = mobile.replace(/[\s\-+()]/g, '');
    if (!digitsOnly) {
      nextErrors.mobile = t.contact.form.validation.mobileRequired;
    } else if (!/^\d{10,15}$/.test(digitsOnly)) {
      nextErrors.mobile = t.contact.form.validation.mobileInvalid;
    }

    if (!service) {
      nextErrors.service = t.contact.form.validation.serviceRequired;
    }

    if (message.trim().length < 8) {
      nextErrors.message = t.contact.form.validation.messageRequired;
    }

    return nextErrors;
  };

  const getServiceLabel = (value: ServiceOptionValue): string => {
    if (!value) return '';
    return t.contact.form.serviceOptions[value];
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceLabel = getServiceLabel(service);
    const composedWhatsappText = encodeURIComponent(
      `${t.contact.businessNameValue}\n` +
        `${t.contact.form.fullNameLabel}: ${fullName.trim()}\n` +
        `${t.contact.form.mobileLabel}: ${mobile.trim()}\n` +
        `${t.contact.form.serviceLabel}: ${serviceLabel}\n` +
        `${t.contact.form.messageLabel}: ${message.trim()}`
    );
    const whatsappMessageUrl = `${baseWhatsappUrl}?text=${composedWhatsappText}`;

    if (
      businessConfig.enquiryForm.mode === 'webhook' &&
      businessConfig.enquiryForm.webhookUrl.trim() !== ''
    ) {
      setSubmission({ status: 'submitting' });
      try {
        const response = await fetch(businessConfig.enquiryForm.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            mobile: mobile.trim(),
            service: serviceLabel,
            message: message.trim(),
            language,
          }),
        });
        if (!response.ok) {
          throw new Error('Webhook request failed');
        }
        setSubmission({ status: 'webhook-success' });
      } catch {
        setSubmission({ status: 'error' });
      }
      return;
    }

    // Initial template mode: clearly show validated preview without faking backend transmission
    setSubmission({ status: 'template-success', whatsappMessageUrl });
  };

  const handleReset = () => {
    setFullName('');
    setMobile('');
    setService('');
    setMessage('');
    setErrors({});
    setSubmission({ status: 'idle' });
  };

  const addressText = businessConfig.contact.addressDisplay[language];
  const hoursText = businessConfig.contact.workingHoursDisplay[language];

  const contactItems = [
    {
      icon: Building2,
      label: t.contact.labels.businessName,
      value: t.contact.businessNameValue,
    },
    {
      icon: Phone,
      label: t.contact.labels.phone,
      value: businessConfig.contact.phoneDisplay,
      href: `tel:${businessConfig.contact.phoneDialer}`,
    },
    {
      icon: MessageCircle,
      label: t.contact.labels.whatsapp,
      value: businessConfig.contact.whatsappDisplay,
      href: baseWhatsappUrl,
      external: true,
    },
    {
      icon: MapPin,
      label: t.contact.labels.address,
      value: addressText,
    },
    {
      icon: Clock,
      label: t.contact.labels.workingHours,
      value: hoursText,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`bg-white py-18 sm:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-widest text-[#F39A24] uppercase sm:text-sm">
            {t.contact.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#142B40] sm:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="mt-3 text-base text-[#687887] sm:text-lg">{t.contact.subtitle}</p>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#F39A24]" />
        </div>

        {/* Two-Column Contact Info + Enquiry Form */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column — Contact Information */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-[#142B40] p-6 text-white shadow-lg sm:p-8">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-white">
                  {t.contact.infoCardTitle}
                </h3>
                <div className="mt-2 h-0.5 w-12 bg-[#F39A24]" />

                <dl className="mt-7 space-y-5">
                  {contactItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F39A24]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <dt className="text-xs font-semibold tracking-wider text-[#A7B5C2] uppercase">
                            {item.label}
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-white sm:text-base break-words">
                            {item.href ? (
                              <a
                                href={item.href}
                                target={item.external ? '_blank' : undefined}
                                rel={item.external ? 'noopener noreferrer' : undefined}
                                className="hover:text-[#F39A24] transition-colors"
                              >
                                {item.value}
                              </a>
                            ) : (
                              item.value
                            )}
                          </dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>

              {/* Action Buttons */}
              <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  href={`tel:${businessConfig.contact.phoneDialer}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#F39A24] px-4 py-3 text-sm font-extrabold text-[#142B40] transition-colors hover:bg-[#ffaa3b]"
                >
                  <Phone className="h-4 w-4 stroke-[2.5]" />
                  <span>{t.contact.buttons.callNow}</span>
                </a>

                <a
                  href={baseWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  <MessageCircle className="h-4 w-4 text-[#F39A24]" />
                  <span>{t.contact.buttons.whatsappUs}</span>
                </a>

                <a
                  href={businessConfig.contact.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-transparent px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  <Navigation className="h-4 w-4 text-[#F39A24]" />
                  <span>{t.contact.buttons.getDirections}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column — Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-[#142B40]/12 bg-[#F5F6F7] p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-[#142B40]">{t.contact.form.title}</h3>
              <p className="mt-1.5 text-sm text-[#687887]">{t.contact.form.subtitle}</p>

              {submission.status === 'template-success' || submission.status === 'webhook-success' ? (
                <div className="mt-6 rounded-xl border border-[#142B40]/15 bg-white p-6 shadow-xs">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                    <div>
                      <h4 className="text-base font-extrabold text-[#142B40]">
                        {submission.status === 'template-success'
                          ? t.contact.form.status.templateSuccessTitle
                          : t.contact.form.status.webhookSuccessTitle}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#687887]">
                        {submission.status === 'template-success'
                          ? t.contact.form.status.templateSuccessBody
                          : t.contact.form.status.webhookSuccessBody}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-3">
                        {submission.status === 'template-success' && (
                          <a
                            href={submission.whatsappMessageUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#F39A24] px-4 py-2.5 text-sm font-extrabold text-[#142B40] hover:bg-[#ffaa3b]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>{t.contact.form.status.sendViaWhatsapp}</span>
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={handleReset}
                          className="rounded-lg border border-[#142B40]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#142B40] hover:bg-[#F5F6F7] cursor-pointer"
                        >
                          {t.contact.form.status.resetForm}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  {submission.status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                      <div>
                        <p className="font-bold">{t.contact.form.status.errorTitle}</p>
                        <p className="mt-0.5">{t.contact.form.status.errorBody}</p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-sm font-bold text-[#142B40]"
                      >
                        {t.contact.form.fullNameLabel} <span className="text-[#F39A24]">*</span>
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                        placeholder={t.contact.form.fullNamePlaceholder}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202A33] placeholder:text-[#687887]/70 focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#142B40]/15 focus:border-[#142B40] focus:ring-[#F39A24]/30'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Mobile Number */}
                    <div>
                      <label
                        htmlFor="enquiry-mobile"
                        className="block text-sm font-bold text-[#142B40]"
                      >
                        {t.contact.form.mobileLabel} <span className="text-[#F39A24]">*</span>
                      </label>
                      <input
                        id="enquiry-mobile"
                        type="tel"
                        value={mobile}
                        onChange={(e) => {
                          setMobile(e.target.value);
                          if (errors.mobile) setErrors((p) => ({ ...p, mobile: undefined }));
                        }}
                        placeholder={t.contact.form.mobilePlaceholder}
                        aria-invalid={Boolean(errors.mobile)}
                        className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202A33] placeholder:text-[#687887]/70 focus:outline-none focus:ring-2 ${
                          errors.mobile
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-[#142B40]/15 focus:border-[#142B40] focus:ring-[#F39A24]/30'
                        }`}
                      />
                      {errors.mobile && (
                        <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.mobile}</p>
                      )}
                    </div>
                  </div>

                  {/* Service Required */}
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-sm font-bold text-[#142B40]"
                    >
                      {t.contact.form.serviceLabel} <span className="text-[#F39A24]">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value as ServiceOptionValue);
                        if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202A33] focus:outline-none focus:ring-2 ${
                        errors.service
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-[#142B40]/15 focus:border-[#142B40] focus:ring-[#F39A24]/30'
                      }`}
                    >
                      <option value="">{t.contact.form.servicePlaceholder}</option>
                      <option value="rewinding">{t.contact.form.serviceOptions.rewinding}</option>
                      <option value="bearing">{t.contact.form.serviceOptions.bearing}</option>
                      <option value="maintenance">{t.contact.form.serviceOptions.maintenance}</option>
                      <option value="pump">{t.contact.form.serviceOptions.pump}</option>
                      <option value="other">{t.contact.form.serviceOptions.other}</option>
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.service}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-bold text-[#142B40]"
                    >
                      {t.contact.form.messageLabel} <span className="text-[#F39A24]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                      }}
                      placeholder={t.contact.form.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202A33] placeholder:text-[#687887]/70 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-[#142B40]/15 focus:border-[#142B40] focus:ring-[#F39A24]/30'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-semibold text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submission.status === 'submitting'}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#F39A24] px-6 py-3.5 text-sm font-extrabold tracking-wide text-[#142B40] shadow-sm transition-colors hover:bg-[#ffaa3b] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#142B40] sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4 stroke-[2.5]" />
                    <span>
                      {submission.status === 'submitting'
                        ? t.contact.form.submittingButton
                        : t.contact.form.submitButton}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Embed / Configurable Placeholder */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#142B40]/12 bg-[#F5F6F7]">
          {businessConfig.contact.googleMapsEmbedUrl ? (
            <iframe
              src={businessConfig.contact.googleMapsEmbedUrl}
              title={t.contact.map.iframeTitle}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#142B40] text-[#F39A24]">
                <MapPin className="h-6 w-6" />
              </div>
              <h4 className="mt-4 text-base font-extrabold text-[#142B40]">
                {t.contact.map.placeholderHeading}
              </h4>
              <p className="mt-1.5 max-w-xl text-sm text-[#687887]">
                {t.contact.map.placeholderDescription}
              </p>
              <a
                href={businessConfig.contact.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#142B40]/20 bg-white px-4 py-2 text-sm font-bold text-[#142B40] hover:border-[#F39A24] hover:text-[#F39A24] transition-colors"
              >
                <Navigation className="h-4 w-4" />
                <span>{t.contact.buttons.getDirections}</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
