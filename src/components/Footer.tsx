import { ArrowUpRight } from 'lucide-react';
import { CLUB_INFO, NAV_ITEMS } from '../data/clubData';
import { buildWhatsAppUrl } from '../utils/enquiry';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    CLUB_INFO.contact.whatsappNumber,
    'Hello Flex Nation Club, I would like to learn more about joining the club.'
  );

  return (
    <footer className="border-t border-white/10 bg-[#070709] py-16 text-sm text-[#A1A19A]">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-3 font-display text-3xl font-bold tracking-[0.14em] text-[#F5F5F0] uppercase"
            >
              <img
                src={CLUB_INFO.logoImage}
                alt=""
                aria-hidden="true"
                className="h-10 w-10 shrink-0 object-contain brightness-0 invert"
              />
              <span>{CLUB_INFO.brandName}</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A1A19A]">
              Built for more. Multi-floor strength training, combat studios, sauna recovery,
              and certified coaching in RT Nagar, Bengaluru.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5 text-xs font-semibold tracking-[0.12em] uppercase">
              <a
                href={CLUB_INFO.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
              >
                <span>Instagram {CLUB_INFO.social.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A96E]" aria-hidden="true" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A96E]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-[#71716B] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[#D4D4CE] transition-colors hover:text-[#C9A96E]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#gallery"
                  className="text-sm text-[#D4D4CE] transition-colors hover:text-[#C9A96E]"
                >
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours column */}
          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.16em] text-[#71716B] uppercase">
              Club Desk &amp; Location
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#D4D4CE]">
              {CLUB_INFO.address.line1}, {CLUB_INFO.address.line2}, Bengaluru 560032
            </p>
            <div className="mt-4 flex flex-col gap-1.5 tabular-nums">
              <a
                href={CLUB_INFO.contact.primaryPhoneHref}
                className="text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
              >
                {CLUB_INFO.contact.primaryPhoneDisplay}
              </a>
              <a
                href={CLUB_INFO.contact.emailHref}
                className="text-[#A1A19A] transition-colors hover:text-[#C9A96E]"
              >
                {CLUB_INFO.contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#71716B] sm:flex-row sm:items-center">
          <p>© {currentYear} {CLUB_INFO.brandName}. All rights reserved.</p>
          <p>RT Nagar, Bengaluru · Karnataka, India</p>
        </div>
      </div>
    </footer>
  );
}
