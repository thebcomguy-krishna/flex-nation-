import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { CLUB_INFO, MEMBERSHIP_TIERS } from '../data/clubData';
import { buildWhatsAppUrl } from '../utils/enquiry';

interface MembershipsSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function MembershipsSection({ onSelectPlan }: MembershipsSectionProps) {
  const whatsappRatesUrl = buildWhatsAppUrl(
    CLUB_INFO.contact.whatsappNumber,
    'Hello Flex Nation Club, please share current membership rates and available trial slots.'
  );

  return (
    <section
      id="memberships"
      aria-labelledby="memberships-heading"
      className="border-y border-white/[0.08] bg-[#121215] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
              Memberships
            </p>
            <h2
              id="memberships-heading"
              className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
            >
              Flexible plans shaped around your commitment.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-[#A1A19A] sm:text-base">
              Choose from monthly, annual, family, or personal training structures. Current
              membership rates and trial availability are shared directly by our club
              advisors—no hidden fees or guesswork.
            </p>
          </div>
        </div>

        {/* 4-column architectural membership grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {MEMBERSHIP_TIERS.map((tier) => {
            const isFeatured = Boolean(tier.featured);

            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between border p-7 transition-colors duration-200 lg:p-8 ${
                  isFeatured
                    ? 'border-[#C9A96E]/50 border-t-2 border-t-[#C9A96E] bg-[#18181D]'
                    : 'border-white/10 bg-[#0D0D10] hover:border-white/25'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-medium ${
                      isFeatured ? 'text-[#C9A96E]' : 'text-[#71716B]'
                    }`}
                  >
                    {tier.cadenceLabel}
                  </p>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-[#F5F5F0] uppercase">
                    {tier.name}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A19A]">
                    {tier.summary}
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="text-xs font-medium tracking-[0.12em] text-[#71716B] uppercase">
                      What Is Included
                    </p>
                    <ul className="mt-4 space-y-3 text-sm text-[#D4D4CE]">
                      {tier.inclusions.map((inclusion) => (
                        <li key={inclusion} className="flex items-start gap-3">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]"
                            aria-hidden="true"
                          />
                          <span>{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectPlan(tier.name)}
                    className={`inline-flex min-h-[46px] w-full items-center justify-between gap-2 px-4 py-3 text-xs font-semibold tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      isFeatured
                        ? 'bg-[#F5F5F0] text-[#09090B] hover:bg-[#C9A96E]'
                        : 'border border-white/20 text-[#F5F5F0] hover:border-[#C9A96E] hover:text-[#C9A96E]'
                    }`}
                  >
                    <span className="truncate">{tier.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complimentary club tour & direct WhatsApp rates strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-white/10 bg-[#0D0D10] p-7 sm:flex-row sm:items-center lg:p-9">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#C9A96E] uppercase">
              Experience Lahari Arcade Firsthand
            </p>
            <p className="mt-2 text-base font-medium text-[#F5F5F0] sm:text-lg">
              Prefer current fee details or a guided tour before joining? Speak directly with our club desk.
            </p>
          </div>

          <a
            href={whatsappRatesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-3 border border-[#C9A96E]/60 bg-[#C9A96E]/10 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C9A96E] hover:text-[#09090B]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Request Rates on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
