import { useState } from 'react';
import { LazyMotion, domAnimation } from 'motion/react';
import { CompetitiveSection } from '../components/competitive/CompetitiveSection';
import { Footer } from '../components/footer/Footer';
import { HeroSection } from '../components/hero/HeroSection';
import { AboutSection } from '../components/layout/AboutSection';
import { Navbar } from '../components/navigation/Navbar';
import { NewsSection } from '../components/news/NewsSection';
import { InquiryModal, type InquiryMode } from '../components/recruitment/InquiryModal';
import { RecruitmentSection } from '../components/recruitment/RecruitmentSection';
import { RosterSection } from '../components/roster/RosterSection';
import { SponsorsSection } from '../components/sponsors/SponsorsSection';

export function HomePage() {
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>(null);

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="min-h-screen bg-[#070709] text-[#F2F2F0] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#C81E2B] focus:text-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar onOpenJoinModal={() => setInquiryMode('recruitment')} />

        <main id="main-content" className="flex-1">
          <HeroSection onOpenJoinModal={() => setInquiryMode('recruitment')} />
          <AboutSection />
          <RosterSection />
          <CompetitiveSection />
          <NewsSection />
          <RecruitmentSection onOpenJoinModal={() => setInquiryMode('recruitment')} />
          <SponsorsSection onOpenSponsorModal={() => setInquiryMode('sponsorship')} />
        </main>

        <Footer />

        <InquiryModal mode={inquiryMode} onClose={() => setInquiryMode(null)} />
      </div>
    </LazyMotion>
  );
}
