import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { CLUB_INFO, HERO_CONTENT } from '../data/clubData';
import { MediaFrame } from './MediaFrame';

interface HeroProps {
  onExploreMemberships: () => void;
  onGetStarted: () => void;
}

export function Hero({ onExploreMemberships, onGetStarted }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[92vh] lg:min-h-[96vh] flex-col justify-between overflow-hidden bg-[#09090B] pt-24"
    >
      {/* Full-bleed authentic club photography */}
      <div className="absolute inset-0">
        <MediaFrame
          src={HERO_CONTENT.image}
          alt={HERO_CONTENT.imageAlt}
          priority
          editorialGrade={false}
          className="h-full w-full"
          imgClassName="object-center brightness-[0.68] contrast-[1.12] saturate-[0.8]"
        />
        {/* Measured contrast scrims preserving architectural floor depth */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/75 to-[#09090B]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/55"
        />
      </div>

      {/* Main focal hero statement */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 items-center px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-[#C9A96E] uppercase">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="mt-5 font-display text-[clamp(3.75rem,8.5vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.01em] text-[#F5F5F0] uppercase">
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-6 text-lg font-medium text-[#E5E5DF] sm:text-xl lg:text-2xl">
            {HERO_CONTENT.subheadline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A19A] sm:text-base">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreMemberships}
              className="inline-flex min-h-[48px] items-center gap-3 bg-[#F5F5F0] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C9A96E] cursor-pointer"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex min-h-[48px] items-center gap-3 border border-white/30 bg-[#09090B]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase whitespace-nowrap shrink-0 backdrop-blur-xs transition-colors duration-150 hover:border-[#C9A96E] hover:text-[#C9A96E] cursor-pointer"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Architectural bottom bar with verified club anchor info */}
      <div className="relative z-10 border-t border-white/10 bg-[#09090B]/70 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-[#A1A19A] lg:px-10">
          <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5">
            <span className="text-[#F5F5F0]">Lahari Arcade, RT Nagar</span>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">·</span>
            <span className="tabular-nums">Mon–Sat 05:30 AM – 10:00 PM</span>
            <span aria-hidden="true" className="hidden text-white/25 md:inline">·</span>
            <span className="hidden tabular-nums md:inline">Sun 08:00 AM – 02:00 PM</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#C9A96E] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F0]"
          >
            <span>Explore The Club</span>
            <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
