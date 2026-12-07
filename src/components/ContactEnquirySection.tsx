import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLUB_INFO, MEMBERSHIP_TIERS } from '../data/clubData';
import {
  buildWhatsAppUrl,
  formatEnquiryWhatsAppMessage,
  INITIAL_ENQUIRY_VALUES,
  validateEnquiryForm,
  type EnquiryFormValues,
  type EnquiryValidationErrors,
} from '../utils/enquiry';

interface ContactEnquirySectionProps {
  selectedPlan: string;
  selectionNonce: number;
}

const CALLBACK_WINDOWS = [
  'Morning (6:00 AM – 11:00 AM)',
  'Midday (11:00 AM – 5:00 PM)',
  'Evening (5:00 PM – 9:30 PM)',
];

const PLAN_OPTIONS = [
  ...MEMBERSHIP_TIERS.map((tier) => tier.name),
  'General Club Tour / Enquiry',
];

export function ContactEnquirySection({
  selectedPlan,
  selectionNonce,
}: ContactEnquirySectionProps) {
  const [formValues, setFormValues] = useState<EnquiryFormValues>({
    ...INITIAL_ENQUIRY_VALUES,
    membershipInterest: selectedPlan || INITIAL_ENQUIRY_VALUES.membershipInterest,
  });
  const [errors, setErrors] = useState<EnquiryValidationErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] =
    useState<EnquiryFormValues | null>(null);
  const [planNotice, setPlanNotice] = useState<string>('');
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (selectionNonce === 0) return;

    setSubmittedEnquiry(null);
    setFormValues((prev) => ({
      ...prev,
      membershipInterest: selectedPlan || prev.membershipInterest,
    }));
    setErrors((prev) => ({ ...prev, membershipInterest: undefined }));
    setPlanNotice(
      selectedPlan
        ? `Selected enquiry focus: ${selectedPlan}`
        : 'Ready for your membership enquiry.'
    );

    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [selectedPlan, selectionNonce]);

  const handleFieldChange = (
    field: keyof EnquiryFormValues,
    value: string
  ) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEnquiryForm(formValues);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedEnquiry({ ...formValues });
  };

  const handleReset = () => {
    setSubmittedEnquiry(null);
    setFormValues({
      ...INITIAL_ENQUIRY_VALUES,
      membershipInterest: selectedPlan || INITIAL_ENQUIRY_VALUES.membershipInterest,
    });
    setErrors({});
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    CLUB_INFO.contact.whatsappNumber,
    'Hello Flex Nation Club, I would like to enquire about memberships and visiting the RT Nagar club.'
  );

  const submittedWhatsAppUrl = submittedEnquiry
    ? buildWhatsAppUrl(
        CLUB_INFO.contact.whatsappNumber,
        formatEnquiryWhatsAppMessage(submittedEnquiry)
      )
    : directWhatsAppUrl;

  const hasErrorSummary = Object.keys(errors).length > 0;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#09090B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
              Contact &amp; Membership Enquiry
            </p>
            <h2
              id="contact-heading"
              className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
            >
              Visit Lahari Arcade. Start your progression.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-[#A1A19A] sm:text-base">
              Submit your membership enquiry below or message the club desk directly on
              WhatsApp to arrange a club tour, trial workout, or personal training
              consultation.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Location, Hours, Direct Contact & Google Maps */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-7">
              {/* Address */}
              <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-[#C9A96E]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#71716B] uppercase">
                    Club Address
                  </h3>
                  <address className="mt-2 not-italic text-sm leading-relaxed text-[#E5E5DF]">
                    {CLUB_INFO.address.line1}
                    <br />
                    {CLUB_INFO.address.line2}
                    <br />
                    {CLUB_INFO.address.line3}
                  </address>
                </div>
              </div>

              {/* Direct Phone & Email */}
              <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#71716B] uppercase">
                      Club Desk
                    </h3>
                    <div className="mt-2 flex flex-col gap-1 text-sm tabular-nums">
                      <a
                        href={CLUB_INFO.contact.primaryPhoneHref}
                        className="text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
                      >
                        {CLUB_INFO.contact.primaryPhoneDisplay}
                      </a>
                      <a
                        href={CLUB_INFO.contact.secondaryPhoneHref}
                        className="text-[#A1A19A] transition-colors hover:text-[#C9A96E]"
                      >
                        {CLUB_INFO.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xs font-semibold tracking-[0.14em] text-[#71716B] uppercase">
                      Email
                    </h3>
                    <a
                      href={CLUB_INFO.contact.emailHref}
                      className="mt-2 inline-block break-all text-sm text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
                    >
                      {CLUB_INFO.contact.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4 border-b border-white/10 pb-6">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 text-[#C9A96E]"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <h3 className="text-xs font-semibold tracking-[0.14em] text-[#71716B] uppercase">
                    Opening Hours
                  </h3>
                  <dl className="mt-3 space-y-2 text-sm">
                    {CLUB_INFO.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <dt className="text-[#D4D4CE]">{row.days}</dt>
                        <dd className="font-medium tabular-nums text-[#F5F5F0]">
                          {row.time}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2.5 text-xs text-[#71716B]">
                    {CLUB_INFO.hoursFootnote}
                  </p>
                </div>
              </div>

              {/* Direct WhatsApp CTA */}
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[50px] w-full items-center justify-between border border-[#C9A96E] bg-[#C9A96E]/10 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase transition-colors duration-150 hover:bg-[#C9A96E] hover:text-[#09090B]"
              >
                <span className="inline-flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Enquire via WhatsApp</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Google Maps Integration Card */}
            <div className="overflow-hidden border border-white/10 bg-[#121215]">
              <div className="relative h-64 w-full bg-[#16161B]">
                <iframe
                  title="Flex Nation Club Location Map - RT Nagar, Bengaluru"
                  src={CLUB_INFO.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180 opacity-85 transition-opacity duration-200 hover:opacity-100"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 text-xs">
                <span className="text-[#A1A19A]">
                  Lahari Arcade · RT Nagar Main Road
                </span>
                <a
                  href={CLUB_INFO.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-[#C9A96E] uppercase whitespace-nowrap hover:text-[#F5F5F0]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Membership Enquiry Form */}
          <div
            id="enquiry"
            className="border border-white/10 bg-[#121215] p-7 sm:p-9 lg:col-span-7 lg:p-11"
          >
            {submittedEnquiry ? (
              <div
                role="status"
                aria-live="polite"
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] text-[#C9A96E] uppercase">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Enquiry Prepared</span>
                  </div>

                  <h3 className="mt-4 font-display text-4xl font-bold tracking-[0.02em] text-[#F5F5F0] uppercase">
                    Thank you, {submittedEnquiry.fullName.trim()}.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A19A] sm:text-base">
                    Your enquiry summary is ready below. Because online payments and
                    automated booking portals are not enabled on this site, send your
                    prepared enquiry directly to the Flex Nation Club desk on WhatsApp or
                    call us for immediate scheduling.
                  </p>

                  <dl className="mt-8 space-y-3 border-y border-white/10 py-6 text-sm">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#71716B]">Enquiry Focus</dt>
                      <dd className="font-medium text-[#F5F5F0]">
                        {submittedEnquiry.membershipInterest}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#71716B]">Phone / WhatsApp</dt>
                      <dd className="tabular-nums text-[#F5F5F0]">
                        {submittedEnquiry.phone}
                      </dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#71716B]">Email</dt>
                      <dd className="text-[#F5F5F0]">{submittedEnquiry.email}</dd>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="text-[#71716B]">Preferred Callback</dt>
                      <dd className="text-[#F5F5F0]">
                        {submittedEnquiry.preferredTime}
                      </dd>
                    </div>
                    {submittedEnquiry.notes.trim() && (
                      <div className="pt-2">
                        <dt className="text-[#71716B]">Training Goals</dt>
                        <dd className="mt-1 text-[#D4D4CE]">
                          {submittedEnquiry.notes.trim()}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-8 space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#F5F5F0] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase whitespace-nowrap transition-colors hover:bg-[#C9A96E]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[48px] items-center justify-center border border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase whitespace-nowrap transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>

                  <p className="text-xs text-[#71716B]">
                    Prefer to speak directly? Call the club desk at{' '}
                    <a
                      href={CLUB_INFO.contact.primaryPhoneHref}
                      className="tabular-nums text-[#D4D4CE] underline underline-offset-4 hover:text-[#C9A96E]"
                    >
                      {CLUB_INFO.contact.primaryPhoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="border-b border-white/10 pb-6">
                  <h3 className="font-display text-3xl font-bold tracking-[0.02em] text-[#F5F5F0] uppercase sm:text-4xl">
                    Membership Enquiry
                  </h3>
                  <p className="mt-2 text-sm text-[#A1A19A]">
                    Tell us how you want to train. We will prepare your enquiry for our
                    RT Nagar membership desk.
                  </p>
                  {planNotice && (
                    <p
                      role="status"
                      className="mt-3 text-xs font-medium text-[#C9A96E]"
                    >
                      {planNotice}
                    </p>
                  )}
                </div>

                {hasErrorSummary && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 border border-red-400/40 bg-red-950/30 px-4 py-3 text-sm text-red-200"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-red-300"
                      aria-hidden="true"
                    />
                    <span>
                      Please check the highlighted fields below before submitting your
                      enquiry.
                    </span>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                      >
                        Full Name <span aria-hidden="true" className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={formValues.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'enquiry-name-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#09090B] px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#5B5B56] transition-colors focus:border-[#C9A96E] focus:outline-none ${
                          errors.fullName ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="enquiry-name-error"
                          role="alert"
                          className="mt-2 text-xs text-red-300"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                      >
                        Phone / WhatsApp <span aria-hidden="true" className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={formValues.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        placeholder="+91 98XXX XXXXX"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#09090B] px-4 py-3 text-sm tabular-nums text-[#F5F5F0] placeholder:text-[#5B5B56] transition-colors focus:border-[#C9A96E] focus:outline-none ${
                          errors.phone ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          role="alert"
                          className="mt-2 text-xs text-red-300"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                      >
                        Email Address <span aria-hidden="true" className="text-[#C9A96E]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formValues.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#09090B] px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#5B5B56] transition-colors focus:border-[#C9A96E] focus:outline-none ${
                          errors.email ? 'border-red-400' : 'border-white/15'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="enquiry-email-error"
                          role="alert"
                          className="mt-2 text-xs text-red-300"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-plan"
                        className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                      >
                        Membership Interest <span aria-hidden="true" className="text-[#C9A96E]">*</span>
                      </label>
                      <select
                        id="enquiry-plan"
                        name="membershipInterest"
                        value={formValues.membershipInterest}
                        onChange={(e) =>
                          handleFieldChange('membershipInterest', e.target.value)
                        }
                        aria-invalid={Boolean(errors.membershipInterest)}
                        className="mt-2 block min-h-[46px] w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-[#F5F5F0] transition-colors focus:border-[#C9A96E] focus:outline-none"
                      >
                        {PLAN_OPTIONS.map((option) => (
                          <option key={option} value={option} className="bg-[#09090B]">
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                    >
                      Preferred Callback / Visit Window
                    </label>
                    <select
                      id="enquiry-time"
                      name="preferredTime"
                      value={formValues.preferredTime}
                      onChange={(e) =>
                        handleFieldChange('preferredTime', e.target.value)
                      }
                      className="mt-2 block min-h-[46px] w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-[#F5F5F0] transition-colors focus:border-[#C9A96E] focus:outline-none"
                    >
                      {CALLBACK_WINDOWS.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#09090B]">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-notes"
                      className="block text-xs font-semibold tracking-[0.12em] text-[#D4D4CE] uppercase"
                    >
                      Training Goals or Questions (Optional)
                    </label>
                    <textarea
                      id="enquiry-notes"
                      name="notes"
                      rows={4}
                      value={formValues.notes}
                      onChange={(e) => handleFieldChange('notes', e.target.value)}
                      placeholder="Strength training, body transformation, MMA/TRX classes, sauna access, or preferred start date..."
                      className="mt-2 block w-full border border-white/15 bg-[#09090B] px-4 py-3 text-sm text-[#F5F5F0] placeholder:text-[#5B5B56] transition-colors focus:border-[#C9A96E] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center bg-[#F5F5F0] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C9A96E] cursor-pointer"
                    >
                      Submit Membership Enquiry
                    </button>

                    <p className="text-xs text-[#71716B]">
                      No online payment required. Direct club desk follow-up.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
