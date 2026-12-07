import { ArrowUpRight } from 'lucide-react';
import { CLUB_INFO, VERIFIED_REVIEW_STANDING } from '../data/clubData';

interface TestimonialsSectionProps {
  onBookVisit: () => void;
}

export function TestimonialsSection({ onBookVisit }: TestimonialsSectionProps) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-y border-white/[0.08] bg-[#121215] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial rating anchor */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
                {VERIFIED_REVIEW_STANDING.eyebrow}
              </p>

              <h2
                id="reviews-heading"
                className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
              >
                {VERIFIED_REVIEW_STANDING.headline}
              </h2>

              <div className="mt-10 border-y border-white/10 py-7">
                <p className="font-display text-6xl font-bold tabular-nums leading-none text-[#F5F5F0] sm:text-7xl">
                  {VERIFIED_REVIEW_STANDING.ratingDisplay}
                </p>
                <p className="mt-3 text-xs font-medium tracking-[0.12em] text-[#C9A96E] uppercase">
                  {VERIFIED_REVIEW_STANDING.ratingContext}
                </p>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#A1A19A]">
                {VERIFIED_REVIEW_STANDING.integrityNote}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={CLUB_INFO.maps.reviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase whitespace-nowrap transition-colors duration-150 hover:border-[#C9A96E] hover:text-[#C9A96E]"
              >
                <span>Read Public Google Reviews</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onBookVisit}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#C9A96E] uppercase whitespace-nowrap transition-colors hover:text-[#F5F5F0] cursor-pointer"
              >
                <span>Experience the Club Yourself</span>
              </button>
            </div>
          </div>

          {/* Right verified review themes + editable genuine testimonial slots */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <div className="border-t border-white/10">
              {VERIFIED_REVIEW_STANDING.themes.map((theme) => (
                <div
                  key={theme.id}
                  className="grid grid-cols-12 gap-4 border-b border-white/10 py-6"
                >
                  <span className="col-span-2 font-display text-2xl font-semibold tabular-nums text-[#C9A96E]">
                    {theme.index}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-base font-semibold text-[#F5F5F0]">
                      {theme.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A19A]">
                      {theme.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cleanly labeled editable slots for genuine member-approved reviews */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {VERIFIED_REVIEW_STANDING.editableSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="border border-dashed border-white/15 bg-[#0D0D10] p-6"
                >
                  <p className="text-xs font-medium text-[#C9A96E]">
                    {slot.memberLabel}
                  </p>
                  <p className="mt-1 text-xs text-[#71716B]">{slot.programLabel}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A19A]">
                    {slot.placeholderNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
