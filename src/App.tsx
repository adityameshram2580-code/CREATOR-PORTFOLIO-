/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectModal } from './components/ProjectModal';
import { ReelsSection } from './components/ReelsSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolkitProcessSection } from './components/ToolkitProcessSection';
import { VideoModal, type ActiveVideoPayload } from './components/VideoModal';
import {
  brandInfo,
  portfolioProjects,
  type PortfolioCategory,
  type ProjectItem,
  type ReelItem,
} from './data/portfolioData';

const sectionIds = ['home', 'about', 'services', 'portfolio', 'reels', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [activeVideo, setActiveVideo] = useState<ActiveVideoPayload | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('Graphic Design');

  // Track active navigation section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const visibleProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioProjects;
    return portfolioProjects.filter(
      (project) =>
        project.category === activeCategory ||
        project.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const currentProjectIndex = useMemo(() => {
    if (!selectedProjectId) return -1;
    return visibleProjects.findIndex((p) => p.id === selectedProjectId);
  }, [selectedProjectId, visibleProjects]);

  const selectedProject: ProjectItem | null =
    currentProjectIndex >= 0 ? visibleProjects[currentProjectIndex] : null;

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectServiceCategory = (category: PortfolioCategory) => {
    setActiveCategory(category);
    scrollToSection('#portfolio');
  };

  const handleWatchShowreel = () => {
    setActiveVideo({
      title: `${brandInfo.name} — Showreel`,
      subtitle: 'Motion Graphics · Video Editing · Visual Storytelling',
      description:
        'Add your real showreel MP4 URL (brandInfo.showreelVideoUrl) or Instagram Reel link (brandInfo.showreelInstagramEmbedUrl) in src/data/portfolioData.ts to play it right here.',
      videoUrl: brandInfo.showreelVideoUrl,
      instagramUrl: brandInfo.showreelInstagramEmbedUrl || brandInfo.instagramUrl,
      thumbnailUrl: brandInfo.portraitImage,
      isVertical: false,
    });
  };

  const handleSelectReel = (reel: ReelItem) => {
    setActiveVideo({
      title: reel.title,
      subtitle: reel.category,
      description: reel.description,
      videoUrl: reel.videoUrl,
      instagramUrl: reel.instagramUrl,
      thumbnailUrl: reel.thumbnailUrl,
      isVertical: true,
    });
  };

  const handlePrevProject = () => {
    if (visibleProjects.length === 0 || currentProjectIndex < 0) return;
    const prevIdx =
      (currentProjectIndex - 1 + visibleProjects.length) % visibleProjects.length;
    setSelectedProjectId(visibleProjects[prevIdx].id);
  };

  const handleNextProject = () => {
    if (visibleProjects.length === 0 || currentProjectIndex < 0) return;
    const nextIdx = (currentProjectIndex + 1) % visibleProjects.length;
    setSelectedProjectId(visibleProjects[nextIdx].id);
  };

  const handleStartProjectFromModal = (serviceName: string) => {
    setSelectedProjectId(null);
    setPreselectedService(serviceName);
    window.setTimeout(() => scrollToSection('#contact'), 80);
  };

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      <Navbar
        activeSection={activeSection}
        onHireClick={() => scrollToSection('#contact')}
      />

      <main>
        <HeroSection
          onExploreWork={() => scrollToSection('#portfolio')}
          onWatchShowreel={handleWatchShowreel}
          onHireMe={() => scrollToSection('#contact')}
        />

        <AboutSection />

        <ServicesSection onSelectCategory={handleSelectServiceCategory} />

        <PortfolioSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />

        <ReelsSection onSelectReel={handleSelectReel} />

        <ToolkitProcessSection />

        <ContactSection preselectedService={preselectedService} />
      </main>

      <Footer onSelectServiceCategory={handleSelectServiceCategory} />

      <ProjectModal
        project={selectedProject}
        currentIndex={Math.max(currentProjectIndex, 0)}
        totalCount={visibleProjects.length}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onStartProject={handleStartProjectFromModal}
      />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
