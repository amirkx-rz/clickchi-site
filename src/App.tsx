import { useState } from 'react';
import { AmbientOrbs } from './components/AmbientOrbs';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { ServicesSection } from './components/ServicesSection';
import type { ProjectItem } from './data/siteContent';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="relative min-h-screen bg-[#141B3D] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#8BD450] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0E132B]"
      >
        رفتن به محتوای اصلی
      </a>

      <AmbientOrbs />
      <Header />

      <main id="main-content">
        <Hero />
        <ServicesSection />
        <PortfolioSection onSelectProject={setSelectedProject} />
        <ProcessSection />
        <PricingSection />
        <FaqSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
