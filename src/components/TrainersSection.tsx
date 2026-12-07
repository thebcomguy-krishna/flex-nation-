import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TRAINER_SLOTS } from '../data/clubData';

interface TrainersSectionProps {
  onEnquireCoaching: () => void;
}

export function TrainersSection({ onEnquireCoaching }: TrainersSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="trainers"
      aria-labelledby="trainers-heading"
      className="bg-[#09090B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
              Coaching &amp; Personal Training
            </p>
            <h2
              id="trainers-heading"
              className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
            >
              Certified coaches. Tailored blueprints.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-[#A1A19A] sm:text-base">
              Flex Nation Club is staffed by experienced, certified trainers applying
              evidence-based training methods and one-on-one guidance across strength,
              personal training, combat conditioning, and yoga.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINER_SLOTS.map((coach, idx) => (
            <article
              key={coach.id}
              className="group flex flex-col justify-between border border-white/10 bg-[#121215] transition-colors duration-200 hover:border-[#C9A96E]/50"
            >
              <div>
                {/* Stylized cartoon portrait frame matching club obsidian-bronze identity */}
                <div className="relative aspect-square overflow-hidden border-b border-white/10 bg-[#111114]">
                  {failedImages[coach.id] ? (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#1A1A1F] to-[#111114] p-6">
                      <span
                        aria-hidden="true"
                        className="font-display text-6xl font-bold leading-none tracking-[0.06em] text-[#F5F5F0]/90"
                      >
                        {coach.initials}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={coach.avatarImage}
                      alt={coach.avatarAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [coach.id]: true }))
                      }
                      className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  )}

                  {/* Subtle top scrim for clean unboxed discipline index */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#09090B]/85 via-[#09090B]/40 to-transparent"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 text-xs text-[#D4D4CE]">
                    <span className="tabular-nums text-[#C9A96E]">0{idx + 1}</span>
                    <span>{coach.discipline}</span>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs text-[#C9A96E]">{coach.editableFields.namePlaceholder}</p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight tracking-[0.02em] text-[#F5F5F0] uppercase">
                    {coach.roleTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#71716B]">
                    {coach.editableFields.certificationPlaceholder}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#A1A19A]">
                    {coach.summary}
                  </p>

                  <p className="mt-5 border-t border-white/10 pt-4 text-xs text-[#D4D4CE]">
                    {coach.focusAreas.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={onEnquireCoaching}
                  className="inline-flex min-h-[42px] w-full items-center justify-between border border-white/15 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F5F5F0] uppercase transition-colors duration-150 hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
                >
                  <span>Enquire for 1-on-1</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
