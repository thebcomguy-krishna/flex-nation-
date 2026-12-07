import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { CLUB_INFO, NAV_ITEMS } from '../data/clubData';
import { buildWhatsAppUrl } from '../utils/enquiry';

interface NavbarProps {
  onEnquireClick: (planName?: string) => void;
}

export function Navbar({ onEnquireClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleMobileNav = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickWhatsAppUrl = buildWhatsAppUrl(
    CLUB_INFO.contact.whatsappNumber,
    'Hello Flex Nation Club, I would like to enquire about club memberships and schedule a visit.'
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          isScrolled || mobileMenuOpen
            ? 'border-b border-white/10 bg-[#09090B]/95 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:h-20 lg:px-10">
          {/* Zone 1: Single-line brand mark + wordmark */}
          <a
            href="#home"
            className="inline-flex items-center gap-3 font-display text-2xl font-bold tracking-[0.14em] text-[#F5F5F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#C9A96E]"
          >
            <img
              src={CLUB_INFO.logoImage}
              alt=""
              aria-hidden="true"
              className="h-9 w-9 shrink-0 object-contain brightness-0 invert"
            />
            <span>{CLUB_INFO.brandName}</span>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-[#D4D4CE] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F0] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#C9A96E] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onEnquireClick()}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center bg-[#F5F5F0] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#09090B] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#C9A96E] cursor-pointer"
            >
              Join Now
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#F5F5F0] transition-colors duration-150 hover:border-[#C9A96E] hover:text-[#C9A96E] lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#09090B] px-6 pt-24 pb-10 lg:hidden overflow-y-auto"
        >
          <nav aria-label="Mobile sections" className="flex flex-col border-t border-white/10">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileNav(item.href);
                }}
                className="flex items-baseline justify-between border-b border-white/10 py-4 text-[#F5F5F0] transition-colors hover:text-[#C9A96E]"
              >
                <span className="font-display text-3xl font-semibold tracking-[0.04em] uppercase">
                  {item.label}
                </span>
                <span className="text-xs font-medium tabular-nums text-[#71716B]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onEnquireClick();
              }}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#F5F5F0] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#09090B] uppercase transition-colors hover:bg-[#C9A96E] cursor-pointer"
            >
              Enquire for Membership
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center border border-white/20 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#F5F5F0] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
            >
              WhatsApp Club Desk
            </a>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 text-xs text-[#A1A19A]">
              <a
                href={CLUB_INFO.contact.primaryPhoneHref}
                className="inline-flex items-center gap-2 tabular-nums hover:text-[#F5F5F0]"
              >
                <Phone className="h-3.5 w-3.5 text-[#C9A96E]" />
                {CLUB_INFO.contact.primaryPhoneDisplay}
              </a>
              <span>{CLUB_INFO.locationShort}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
