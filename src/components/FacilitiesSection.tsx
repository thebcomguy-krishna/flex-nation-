import { ArrowUpRight } from 'lucide-react';
import { FACILITIES } from '../data/clubData';
import { MediaFrame } from './MediaFrame';

interface FacilitiesSectionProps {
  onEnquirePlan: (planName?: string) => void;
}

export function FacilitiesSection({ onEnquirePlan }: FacilitiesSectionProps) {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="border-y border-white/[0.08] bg-[#121215] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-white/10 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
              Facilities &amp; Services
            </p>
            <h2
              id="facilities-heading"
              className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
            >
              Spaces engineered for every discipline.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm leading-relaxed text-[#A1A19A] sm:text-base">
              From heavy compound lifts and metabolic conditioning to MMA, Yoga, and thermal
              sauna recovery, every zone at Flex Nation Club is built for focused work.
            </p>
          </div>
        </div>

        {/* 2x2 Large-format architectural showcase */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {FACILITIES.map((facility) => (
            <article
              key={facility.id}
              className="group flex flex-col border border-white/[0.09] bg-[#0D0D10] transition-colors duration-200 hover:border-white/20"
            >
              <div className="relative overflow-hidden border-b border-white/[0.08]">
                <MediaFrame
                  src={facility.image}
                  alt={facility.imageAlt}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 bg-[#09090B]/85 px-3 py-1 font-display text-lg font-semibold tabular-nums tracking-[0.08em] text-[#C9A96E]">
                  {facility.index}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-7 lg:p-8">
                <div>
                  <p className="text-xs font-medium text-[#A1A19A]">
                    {facility.subtitle}
                  </p>

                  <h3 className="mt-2 font-display text-3xl font-bold tracking-[0.02em] text-[#F5F5F0] uppercase">
                    {facility.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A1A19A]">
                    {facility.description}
                  </p>

                  <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-sm text-[#D4D4CE]">
                    {facility.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-[#C9A96E]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-2">
                  <button
                    type="button"
                    onClick={() => onEnquirePlan('Personal Training & Trial')}
                    className="inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase transition-colors duration-150 hover:text-[#C9A96E] cursor-pointer"
                  >
                    <span>Book a Club Tour</span>
                    <ArrowUpRight className="h-4 w-4 text-[#C9A96E]" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
