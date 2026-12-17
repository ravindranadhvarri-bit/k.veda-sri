import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_LINKS } from './data/portfolioData';
import { checkAndDownloadResume } from './utils/resumeDownload';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EducationTimeline } from './components/EducationTimeline';
import { SkillsShowcase } from './components/SkillsShowcase';
import { StrengthsSection } from './components/StrengthsSection';
import { InterestsSection } from './components/InterestsSection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';
import { ResumeStatusModal } from './components/ResumeStatusModal';
import { DesktopCursor } from './components/DesktopCursor';

export function App() {
  const [activeSection, setActiveSection] = useState('about');
  const [isDownloadingResume, setIsDownloadingResume] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-42% 0px -48% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = async () => {
    if (isDownloadingResume) return;
    setIsDownloadingResume(true);
    try {
      const result = await checkAndDownloadResume();
      if (!result.available) {
        setResumeModalOpen(true);
      }
    } finally {
      setIsDownloadingResume(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to content
      </a>

      <DesktopCursor />

      <Header
        activeSection={activeSection}
        onDownloadResume={handleDownloadResume}
        isDownloadingResume={isDownloadingResume}
      />

      <main id="main-content">
        <HeroSection
          onDownloadResume={handleDownloadResume}
          isDownloadingResume={isDownloadingResume}
        />
        <AboutSection />
        <EducationTimeline />
        <SkillsShowcase />
        <StrengthsSection />
        <InterestsSection />
        <ConnectSection
          onDownloadResume={handleDownloadResume}
          isDownloadingResume={isDownloadingResume}
        />
      </main>

      <Footer />

      <ResumeStatusModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </MotionConfig>
  );
}

export default App;
