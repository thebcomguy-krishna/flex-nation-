import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { TrainersSection } from './components/TrainersSection';
import { MembershipsSection } from './components/MembershipsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactEnquirySection } from './components/ContactEnquirySection';
import { Footer } from './components/Footer';
import { WelcomePopup } from './components/WelcomePopup';
import { shouldShowWelcomePopup } from './utils/welcomePopup';

export default function App() {
  const [showWelcomePopup, setShowWelcomePopup] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return true;
    }
    return shouldShowWelcomePopup(window.location.search);
  });
  const [selectedPlan, setSelectedPlan] = useState<string>('Annual Membership');
  const [selectionNonce, setSelectionNonce] = useState<number>(0);

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleEnquirePlan = useCallback(
    (planName?: string) => {
      if (planName) {
        setSelectedPlan(planName);
      }
      setSelectionNonce((prev) => prev + 1);
      scrollToSection('enquiry');
    },
    [scrollToSection]
  );

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F0]">
      {showWelcomePopup && (
        <WelcomePopup onDismiss={() => setShowWelcomePopup(false)} />
      )}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#F5F5F0] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#09090B]"
      >
        Skip to main content
      </a>

      <Navbar onEnquireClick={handleEnquirePlan} />

      <main id="main-content">
        <Hero
          onExploreMemberships={() => scrollToSection('memberships')}
          onGetStarted={() => handleEnquirePlan('General Club Tour / Enquiry')}
        />

        <AboutSection />

        <FacilitiesSection onEnquirePlan={handleEnquirePlan} />

        <TrainersSection
          onEnquireCoaching={() =>
            handleEnquirePlan('Personal Training & Trial')
          }
        />

        <MembershipsSection onSelectPlan={handleEnquirePlan} />

        <GallerySection />

        <TestimonialsSection
          onBookVisit={() => handleEnquirePlan('Personal Training & Trial')}
        />

        <ContactEnquirySection
          selectedPlan={selectedPlan}
          selectionNonce={selectionNonce}
        />
      </main>

      <Footer />
    </div>
  );
}
