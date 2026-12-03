import { useState } from 'react';
import { Link } from 'react-router-dom';
import { threeDProjects } from '../data/creativeWork';
import VideoProjectCard from '../components/VideoProjectCard';
import VideoPreviewModal from '../components/VideoPreviewModal';

export default function Creative3D() {
  const [activePreview, setActivePreview] = useState(null);

  return (
    <main className="flex-grow pt-28 md:pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full z-10 relative">
      <div className="mb-6">
        <Link
          to="/creative"
          className="inline-flex items-center gap-1.5 text-sm text-[#94A3B8] hover:text-[#38BDF8] transition-colors"
        >
          <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          <span>Creative Overview</span>
        </Link>
      </div>

      <header className="mb-12 md:mb-16 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
          Supporting Capability · 3D &amp; VFX
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F1F5F9] tracking-tight mb-4">
          3D Animation &amp; Rendering
        </h1>
        <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed">
          3D product shots, environment lighting, and composited visual effects built to integrate cleanly into video editing projects.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        {threeDProjects.map((project) => (
          <VideoProjectCard
            key={project.id}
            project={project}
            onSelect={setActivePreview}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Link
          to="/video-editing"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] border border-slate-700/80 text-sm font-medium text-[#F1F5F9] hover:border-[#0EA5FF] transition-colors"
        >
          <span>View Video Editing Work</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
        <Link
          to="/creative/motion"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F172A] border border-slate-700/80 text-sm font-medium text-[#F1F5F9] hover:border-[#0EA5FF] transition-colors"
        >
          <span>View Motion Graphics</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </Link>
      </div>

      <VideoPreviewModal project={activePreview} onClose={() => setActivePreview(null)} />
    </main>
  );
}

