import { ABOUT_CONTENT, CLUB_INFO } from '../data/clubData';
import { MediaFrame } from './MediaFrame';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#09090B] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Editorial copy & philosophy pillars */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
                {ABOUT_CONTENT.eyebrow}
              </p>

              <h2
                id="about-heading"
                className="mt-4 font-display text-[clamp(2.5rem,4.5vw,4.25rem)] font-bold leading-[0.96] tracking-[-0.01em] text-[#F5F5F0] uppercase"
              >
                {ABOUT_CONTENT.headline}
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#E5E5DF] sm:text-lg">
                {ABOUT_CONTENT.lead}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#A1A19A] sm:text-base">
                {ABOUT_CONTENT.body}
              </p>
            </div>

            <div className="mt-10 border-t border-white/10">
              {ABOUT_CONTENT.pillars.map((pillar) => (
                <div
                  key={pillar.index}
                  className="grid grid-cols-12 gap-4 border-b border-white/10 py-5"
                >
                  <span className="col-span-2 font-display text-2xl font-semibold tabular-nums text-[#C9A96E]">
                    {pillar.index}
                  </span>
                  <div className="col-span-10">
                    <h3 className="text-sm font-semibold tracking-[0.02em] text-[#F5F5F0] sm:text-base">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A19A]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Architectural photography column */}
          <div className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden border border-white/10">
              <MediaFrame
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                className="aspect-[4/3] w-full lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#71716B]">
              <span>3rd, 4th &amp; 5th Floor · Lahari Arcade, {CLUB_INFO.locationShort}</span>
              <span>Strength · Studios · Recovery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
