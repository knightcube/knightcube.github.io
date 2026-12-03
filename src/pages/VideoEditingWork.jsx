import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { videoEditingProjects } from '../data/videoEditingWork';
import VideoProjectCard from '../components/VideoProjectCard';
import VideoPreviewModal from '../components/VideoPreviewModal';

export default function VideoEditingWork() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePreview, setActivePreview] = useState(null);

  // Only show categories that actually have projects
  const availableCategories = useMemo(() => {
    const cats = Array.from(new Set(videoEditingProjects.map((p) => p.category)));
    return ['All', ...cats];
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return videoEditingProjects;
    return videoEditingProjects.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <main className="flex-grow pt-28 md:pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full z-10 relative">
      {/* Header */}
      <header className="mb-12 md:mb-16 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
          Video Editing Portfolio
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F1F5F9] tracking-tight mb-4">
          Selected Video Work
        </h1>
        <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed">
          Commercials, promotional films, YouTube edits, social cuts, and story-driven post-production crafted to hold attention and communicate clearly.
        </p>
      </header>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-10 pb-6 border-b border-slate-800/80">
        {availableCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                  ? 'bg-[#0EA5FF] text-[#061321] font-semibold shadow-[0_6px_20px_-6px_rgba(14,165,255,0.6)]'
                  : 'bg-[#0F172A] text-[#94A3B8] border border-slate-800 hover:border-[#0EA5FF]/50 hover:text-[#F1F5F9]'
                }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {filteredProjects.map((project) => (
          <VideoProjectCard
            key={project.id}
            project={project}
            onSelect={setActivePreview}
          />
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="rounded-2xl bg-[#0F172A] border border-slate-800/90 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F1F5F9] mb-2">
            Have a Video Project in Mind?
          </h2>
          <p className="text-sm md:text-base text-[#94A3B8] max-w-xl">
            Share your footage, references, or campaign goals and let&apos;s plan the edit.
          </p>
        </div>
        <Link
          to="/contact"
          className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#0EA5FF] text-[#061321] font-semibold text-sm hover:bg-[#38BDF8] transition-colors"
        >
          <span>Get in Touch</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </section>

      <VideoPreviewModal project={activePreview} onClose={() => setActivePreview(null)} />
    </main>
  );
}

