import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutFounder } from './components/AboutFounder';
import { ProgramsSection } from './components/ProgramsSection';
import { GallerySection } from './components/GallerySection';
import { DonateSection } from './components/DonateSection';
import { TestimonialsFaq } from './components/TestimonialsFaq';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingContact } from './components/FloatingContact';

const SECTION_IDS = [
  'home',
  'about',
  'services',
  'gallery',
  'donate',
  'testimonials',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [csrfToken, setCsrfToken] = useState('');

  const refreshCsrfToken = useCallback(async (): Promise<string> => {
    try {
      const res = await fetch('/api/csrf-token');
      if (!res.ok) return '';
      const data = await res.json();
      const token = String(data.csrfToken || '');
      setCsrfToken(token);
      return token;
    } catch {
      return '';
    }
  }, []);

  useEffect(() => {
    refreshCsrfToken();
  }, [refreshCsrfToken]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id === 'testimonials' ? 'donate' : id);
          }
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: 0.05 }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#141A17]">
        <Navbar activeSection={activeSection} />

        <main className="flex-1">
          <Hero />
          <AboutFounder />
          <ProgramsSection />
          <GallerySection />
          <DonateSection csrfToken={csrfToken} onRefreshCsrf={refreshCsrfToken} />
          <TestimonialsFaq />
          <ContactSection csrfToken={csrfToken} onRefreshCsrf={refreshCsrfToken} />
        </main>

        <Footer />
        <FloatingContact />
      </div>
    </MotionConfig>
  );
}
