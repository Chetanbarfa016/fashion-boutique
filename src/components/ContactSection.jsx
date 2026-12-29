import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/useLanguage';
import { useSiteSettings } from '../context/useSiteSettings';
import { CATALOG_CATEGORIES } from '../data/defaultCatalog';
import { buildWhatsAppUrl } from '../data/storeConfig';
import { UI_STRINGS } from '../i18n/translations';

export function ContactSection() {
  const { settings, categories, addEnquiry } = useSiteSettings();
  const { lang, t } = useLanguage();
  const formRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [lastPayload, setLastPayload] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    category: CATALOG_CATEGORIES[0],
    message: '',
  });

  const { contact } = settings;
  const categoryOptions =
    categories && categories.length > 0
      ? categories.map((c) => ({ key: c.categoryKey, label: t(c.title) || c.categoryKey }))
      : CATALOG_CATEGORIES.map((c) => ({ key: c, label: c }));

  // Sync aria-invalid & aria-describedby with CSS :user-invalid (Modern Web Guidance)
  useEffect(() => {
    const form = formRef.current;
    if (!form) return undefined;

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
      else el.removeAttribute('aria-describedby');
    };

    const syncField = (el, announce = false) => {
      if (!el?.matches?.('input, select, textarea')) return;
      const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports?.('selector(:user-invalid)');
      const invalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');
      el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
      linkError(el, invalid);

      if (announce && invalid) {
        const errNode = document.getElementById(el.dataset.error);
        if (errNode) {
          setLiveAnnouncement(errNode.textContent?.trim() || '');
        }
      } else if (!invalid) {
        setLiveAnnouncement('');
      }
    };

    form.querySelectorAll('input, select, textarea').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
    });

    const onBlur = (e) => {
      const el = e.target;
      if (el?.matches?.('input, select, textarea') && typeof CSS !== 'undefined' && !CSS.supports?.('selector(:user-invalid)')) {
        const valid = el.validity.valid;
        el.classList.toggle('user-invalid-fallback', !valid);
        el.classList.toggle('user-valid-fallback', valid);
      }
      syncField(el, true);
    };

    const onInput = (e) => {
      const el = e.target;
      if (el?.hasAttribute?.('aria-invalid')) {
        if (typeof CSS !== 'undefined' && !CSS.supports?.('selector(:user-invalid)')) {
          const valid = el.validity.valid;
          el.classList.toggle('user-invalid-fallback', !valid);
          el.classList.toggle('user-valid-fallback', valid);
        }
        syncField(el, false);
      }
    };

    const onInvalid = (e) => {
      const el = e.target;
      if (el?.matches?.('input, select, textarea') && typeof CSS !== 'undefined' && !CSS.supports?.('selector(:user-invalid)')) {
        el.classList.add('user-invalid-fallback');
      }
      syncField(el, false);
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);

    return () => {
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
    };
  }, [submitted]);

  const handleFieldChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e, openWhatsApp = false) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector(':invalid');
      setLiveAnnouncement(t(UI_STRINGS.contact.validationSummary));
      if (firstInvalid && typeof firstInvalid.focus === 'function') {
        firstInvalid.focus();
      }
      return;
    }

    const saved = addEnquiry({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      category: formData.category,
      message: formData.message.trim(),
    });

    setLastPayload(saved);
    setSubmitted(true);
    setLiveAnnouncement(t(UI_STRINGS.contact.successTitle));
    setFormData({
      name: '',
      phone: '',
      email: '',
      category: CATALOG_CATEGORIES[0],
      message: '',
    });

    if (openWhatsApp) {
      const waText =
        lang === 'hi'
          ? `नमस्ते नूर एंड लूम, मेरा नाम ${saved.name} है। श्रेणी: ${saved.category}। फ़ोन: ${saved.phone}। संदेश: ${saved.message}`
          : `Hello Noor & Loom Atelier, I am ${saved.name}. Interest: ${saved.category}. Phone: ${saved.phone}. Note: ${saved.message}`;
      window.open(buildWhatsAppUrl(contact?.whatsappNumber, waText), '_blank', 'noopener,noreferrer');
    }
  };

  const mapEmbedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    contact?.mapEmbedQuery || 'C-Scheme, Jaipur, Rajasthan',
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section
      id="visit"
      className="py-20 sm:py-28 bg-white/55 dark:bg-stone-950/35 border-t border-stone-900/8 dark:border-stone-100/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] brand-primary-text">
            {t(UI_STRINGS.contact.eyebrow)}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
            {t(UI_STRINGS.contact.heading)}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400 leading-relaxed">
            {t(UI_STRINGS.contact.subheading)}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Store Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[28px] border border-stone-900/10 dark:border-stone-100/10 bg-[#faf7f2] dark:bg-[#151210] p-7 editorial-frame-shadow space-y-6">
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl brand-gradient-bg text-white">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                    {t(UI_STRINGS.contact.addressLabel)}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                    {t(contact?.address)}
                  </p>
                  <a
                    href={contact?.mapLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs font-semibold brand-primary-text hover:underline"
                  >
                    {t(UI_STRINGS.contact.openMaps)} →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-stone-900/10 dark:border-stone-100/10">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl brand-gradient-bg text-white">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                    {t(UI_STRINGS.contact.hoursLabel)}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-stone-900 dark:text-stone-100 leading-relaxed">
                    {t(contact?.hours)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-stone-900/10 dark:border-stone-100/10">
                <a
                  href={contact?.phoneHref || `tel:${contact?.phoneDisplay}`}
                  className="flex items-center gap-3 rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/70 p-3.5 hover:border-amber-700/50 transition-colors"
                >
                  <Phone className="h-4 w-4 brand-primary-text shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {t(UI_STRINGS.contact.phoneLabel)}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {contact?.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${contact?.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-stone-900/70 p-3.5 hover:border-amber-700/50 transition-colors"
                >
                  <Mail className="h-4 w-4 brand-primary-text shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                      {t(UI_STRINGS.contact.emailLabel)}
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                      {contact?.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Google Maps Embed */}
            <div className="overflow-hidden rounded-[28px] border border-stone-900/10 dark:border-stone-100/10 editorial-frame-shadow h-64 bg-stone-200 dark:bg-stone-900">
              <iframe
                title={`${settings.brand.name} Boutique Location Map`}
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          {/* Right Contact Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-stone-900/10 dark:border-stone-100/10 bg-white dark:bg-[#151210] p-7 sm:p-10 editorial-frame-shadow">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-stone-950 dark:text-stone-50">
                {t(UI_STRINGS.contact.formTitle)}
              </h3>

              {/* Polite ARIA live region for validation & submission status */}
              <div aria-live="polite" className="visually-hidden">
                {liveAnnouncement}
              </div>

              {submitted ? (
                <div className="mt-6 rounded-2xl border border-emerald-600/25 bg-emerald-500/10 p-6 sm:p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <h4 className="mt-4 font-display text-2xl font-semibold text-stone-950 dark:text-stone-50">
                    {t(UI_STRINGS.contact.successTitle)}
                  </h4>
                  <p className="mt-2 text-sm text-stone-600 dark:text-stone-300 max-w-md mx-auto">
                    {t(UI_STRINGS.contact.successDesc)}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    {lastPayload && (
                      <a
                        href={buildWhatsAppUrl(
                          contact?.whatsappNumber,
                          `Hello Noor & Loom Atelier, I am ${lastPayload.name} (${lastPayload.phone}). Interest: ${lastPayload.category}. ${lastPayload.message}`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white brand-gradient-bg shadow-md"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>{t(UI_STRINGS.nav.whatsappCta)}</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-stone-900/15 dark:border-stone-100/15 px-6 py-3 text-sm font-semibold text-stone-800 dark:text-stone-200 hover:bg-stone-900/5 dark:hover:bg-stone-100/5"
                    >
                      {t(UI_STRINGS.contact.sendAnother)}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formRef}
                  noValidate
                  onSubmit={(e) => handleSubmit(e, false)}
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-name"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
                      >
                        {t(UI_STRINGS.contact.nameLabel)} <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        enterKeyHint="next"
                        value={formData.name}
                        onChange={handleFieldChange('name')}
                        placeholder={t(UI_STRINGS.contact.namePlaceholder)}
                        data-error="enquiry-name-error"
                        className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-3 text-sm text-stone-900 dark:text-stone-100"
                      />
                      <p id="enquiry-name-error" className="atelier-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                        <span>{t(UI_STRINGS.contact.nameError)}</span>
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-phone"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
                      >
                        {t(UI_STRINGS.contact.phoneFieldLabel)} <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        required
                        pattern="[\d\s+\-()]{10,18}"
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={formData.phone}
                        onChange={handleFieldChange('phone')}
                        placeholder={t(UI_STRINGS.contact.phonePlaceholder)}
                        data-error="enquiry-phone-error"
                        className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-3 text-sm text-stone-900 dark:text-stone-100"
                      />
                      <p id="enquiry-phone-error" className="atelier-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                        <span>{t(UI_STRINGS.contact.phoneError)}</span>
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-email"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
                      >
                        {t(UI_STRINGS.contact.emailFieldLabel)}
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={formData.email}
                        onChange={handleFieldChange('email')}
                        placeholder={t(UI_STRINGS.contact.emailPlaceholder)}
                        data-error="enquiry-email-error"
                        className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-3 text-sm text-stone-900 dark:text-stone-100"
                      />
                      <p id="enquiry-email-error" className="atelier-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                        <span>{t(UI_STRINGS.contact.emailError)}</span>
                      </p>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="enquiry-category"
                        className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
                      >
                        {t(UI_STRINGS.contact.categoryFieldLabel)}
                      </label>
                      <select
                        id="enquiry-category"
                        name="category"
                        value={formData.category}
                        onChange={handleFieldChange('category')}
                        className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-3 text-sm text-stone-900 dark:text-stone-100"
                      >
                        {categoryOptions.map((cat) => (
                          <option key={cat.key} value={cat.key}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="enquiry-message"
                      className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-700 dark:text-stone-300"
                    >
                      {t(UI_STRINGS.contact.messageLabel)} <span className="text-rose-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      required
                      minLength={8}
                      rows={4}
                      enterKeyHint="done"
                      value={formData.message}
                      onChange={handleFieldChange('message')}
                      placeholder={t(UI_STRINGS.contact.messagePlaceholder)}
                      data-error="enquiry-message-error"
                      className="atelier-input rounded-xl border border-stone-900/15 dark:border-stone-100/15 bg-[#faf7f2] dark:bg-stone-900/80 px-4 py-3 text-sm text-stone-900 dark:text-stone-100"
                    />
                    <p id="enquiry-message-error" className="atelier-error-msg items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
                      <span>{t(UI_STRINGS.contact.messageError)}</span>
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white brand-gradient-bg shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{t(UI_STRINGS.contact.submitBtn)}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleSubmit(e, true)}
                      className="inline-flex items-center gap-2 rounded-full border border-stone-900/20 dark:border-stone-100/20 bg-stone-50 dark:bg-stone-900 px-6 py-3.5 text-sm font-semibold text-stone-900 dark:text-stone-100 hover:border-amber-700/50 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 brand-primary-text" aria-hidden="true" />
                      <span>{t(UI_STRINGS.contact.submitWhatsappBtn)}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
