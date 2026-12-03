import { useMemo, useState } from 'react';
import {
  VIDEO_CATEGORIES,
  freelanceServices,
  shortFormProjects,
  softwareStack,
  videoEditingProjects,
} from '../data/videoEditingWork';
import VideoProjectCard from '../components/VideoProjectCard';
import VerticalVideoCard from '../components/VerticalVideoCard';
import VideoPreviewModal from '../components/VideoPreviewModal';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePreview, setActivePreview] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [formStatus, setFormStatus] = useState('');

  const filteredProjects = useMemo(() => {
    const base =
      selectedCategory === 'All'
        ? showAllProjects
          ? videoEditingProjects
          : videoEditingProjects.filter((p) => p.featured)
        : videoEditingProjects.filter((p) => p.category === selectedCategory);
    return base;
  }, [selectedCategory, showAllProjects]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setFormStatus(
        'Form endpoint is not configured yet (VITE_FORMSPREE_ENDPOINT). Please reach out via YouTube or LinkedIn below.'
      );
      return;
    }

    try {
      setFormStatus('Sending...');
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setFormStatus("Message sent! I'll get back to you soon.");
        form.reset();
      } else {
        setFormStatus('Could not send message. Please try again or reach out via LinkedIn.');
      }
    } catch {
      setFormStatus('Could not send message. Please try again or reach out via LinkedIn.');
    }
  };

  return (
    <main id="top" className="flex-grow pt-28 md:pt-28 pb-16 w-full z-10 relative">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[460px] rounded-full opacity-20 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(14,165,255,0.45) 0%, rgba(6,19,33,0) 70%)',
        }}
      />

      {/* SECTION A: HERO */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-4 md:pt-10 pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              Video Editor &amp; 3D Artist
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-[#F1F5F9] leading-[1.08] tracking-tight mb-4">
              Every Frame
              <br />
              Has a <span className="text-[#0EA5FF] text-glow">Purpose.</span>
            </h1>

            <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed max-w-lg mb-7">
              I edit videos and create 3D visuals for content creators, brands and businesses.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-7">
              <a
                href="#work"
                onClick={(e) => scrollToSection(e, 'work')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0EA5FF] text-[#061321] font-semibold text-sm md:text-base hover:bg-[#38BDF8] transition-colors shadow-[0_8px_28px_-6px_rgba(14,165,255,0.5)]"
              >
                <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                <span>View My Work</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F172A] border border-slate-700/80 text-[#F1F5F9] font-semibold text-sm md:text-base hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>Get in Touch</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </a>
            </div>

            {/* 3 Concise Capability Labels */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#0EA5FF]">check_circle</span>
                Video Editing
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-[#0EA5FF]">check_circle</span>
                3D &amp; Motion Graphics
              </span>
            </div>
          </div>

          {/* Right Visual: Editing Workstation */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-700/60 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
              <img
                src="/images/hero-workstation.jpg"
                alt="Video editing workstation showing timeline and colour grading"
                className="w-full aspect-video object-cover block"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061321]/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: SELECTED WORK */}
      <section
        id="work"
        className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16 scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F1F5F9] tracking-tight mb-1.5">
              Selected Work
            </h2>
            <p className="text-sm md:text-base text-[#94A3B8]">
              A few projects that showcase my editing and 3D work.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setShowAllProjects((prev) => !prev);
            }}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
          >
            <span>{showAllProjects ? 'Show Featured' : 'View All Work'}</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {VIDEO_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors ${isActive
                  ? 'bg-[#0EA5FF] text-[#061321] font-semibold'
                  : 'bg-[#0F172A] text-[#94A3B8] border border-slate-800 hover:border-[#0EA5FF]/50 hover:text-[#F1F5F9]'
                  }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 2-Column Landscape Project Grid */}
        {selectedCategory !== 'Short-form' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => (
              <VideoProjectCard
                key={project.id}
                project={project}
                onSelect={setActivePreview}
              />
            ))}
          </div>
        )}

        {/* Short-form & Social Video Subsection */}
        {(selectedCategory === 'All' || selectedCategory === 'Short-form') && (
          <div className={selectedCategory === 'All' ? 'mt-14 pt-12 border-t border-slate-800/80' : ''}>
            <div className="mb-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F1F5F9] tracking-tight mb-1.5">
                Short-form &amp; Reels
              </h3>
              <p className="text-sm md:text-base text-[#94A3B8] max-w-2xl">
                Vertical edits designed for attention, engagement and storytelling across YouTube Shorts, Instagram Reels and social platforms.
              </p>
            </div>

            <div className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible pb-3 md:pb-0 snap-x snap-mandatory -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0">
              {shortFormProjects.map((project) => (
                <VerticalVideoCard
                  key={project.id}
                  project={project}
                  onSelect={setActivePreview}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* SECTION C: SERVICES */}
      <section
        id="services"
        className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16 scroll-mt-24"
      >
        <div className="mb-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F1F5F9] tracking-tight mb-1.5">
            What I Do
          </h2>
          <p className="text-sm md:text-base text-[#94A3B8]">
            Core services I offer as a freelancer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {freelanceServices.map((service) => (
            <div
              key={service.id}
              className="rounded-xl bg-[#0F172A] border border-slate-800/90 p-6 md:p-7 hover:border-[#0EA5FF]/50 transition-colors"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-lg bg-[#1E293B] border border-slate-700/60 flex items-center justify-center text-[#0EA5FF] shrink-0">
                  <span className="material-symbols-outlined text-[24px]">{service.icon}</span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F1F5F9] mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">
                    {service.summary}
                  </p>
                </div>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-slate-800/80">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#F1F5F9]/90">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5FF] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION D: ABOUT ME */}
      <section
        id="about"
        className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16 scroll-mt-24"
      >
        <div className="rounded-2xl bg-[#0F172A] border border-slate-800/90 p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Profile Photo */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden bg-[#1E293B] border border-slate-700/60 shadow-xl">
              <img
                src="/images/personal/Profil_Pic_Round4_flipped.png"
                alt="Rajat Kumar Gupta — Freelance Video Editor and 3D Artist"
                loading="lazy"
                className="w-full h-full object-cover -scale-x-100"
              />
            </div>
          </div>

          {/* Bio & Tools */}
          <div className="md:col-span-8 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F1F5F9] tracking-tight">
              A Little About Me
            </h2>

            <p className="text-base text-[#94A3B8] leading-relaxed max-w-2xl">
              I&apos;m an independent video editor and 3D artist focused on turning ideas and raw footage into polished visual content. I enjoy working with creators and businesses to tell clear, engaging stories through editing, motion and 3D.
            </p>

            {/* Software Badges */}
            <div className="flex flex-wrap gap-2.5">
              {softwareStack.map((tool) => (
                <span
                  key={tool.name}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#1E293B] border border-slate-700/60 text-xs sm:text-sm font-medium text-[#F1F5F9]"
                >
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: tool.color }}
                  />
                  {tool.name}
                </span>
              ))}
            </div>

            <p className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8]">
              <span className="w-2 h-2 rounded-full bg-[#0EA5FF] animate-pulse" />
              Available for freelance projects.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION E: CONTACT */}
      <section
        id="contact"
        className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-12 pb-8 scroll-mt-24"
      >
        <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#0B1E36] to-[#0F172A] border border-[#0EA5FF]/30 p-6 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Copy & Direct Links */}
            <div className="lg:col-span-5 space-y-5">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F1F5F9] tracking-tight">
                Have a Project in Mind?
              </h2>
              <p className="text-base text-[#94A3B8] leading-relaxed">
                Tell me what you&apos;re working on. Let&apos;s make something good.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="https://youtube.com/@knightcube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E293B] border border-slate-700/60 text-sm font-medium text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">smart_display</span>
                  <span>YouTube</span>
                </a>
                <a
                  href="https://linkedin.com/in/knightcube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E293B] border border-slate-700/60 text-sm font-medium text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">work</span>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right Short Project Enquiry Form */}
            <div className="lg:col-span-7 bg-[#061321]/75 border border-slate-800 rounded-xl p-5 sm:p-6">
              <form onSubmit={handleContactSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-[#94A3B8]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="bg-[#0F172A] border border-slate-700/80 text-[#F1F5F9] text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-[#0EA5FF]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-[#94A3B8]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="bg-[#0F172A] border border-slate-700/80 text-[#F1F5F9] text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-[#0EA5FF]"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label htmlFor="contact-type" className="text-xs font-medium text-[#94A3B8]">
                    Project type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    defaultValue="Video Editing"
                    className="bg-[#0F172A] border border-slate-700/80 text-[#F1F5F9] text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-[#0EA5FF]"
                  >
                    <option value="Video Editing">Video Editing</option>
                    <option value="YouTube Editing">YouTube Editing</option>
                    <option value="Commercial / Promo">Commercial / Promo</option>
                    <option value="3D & Motion Graphics">3D &amp; Motion Graphics</option>
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#94A3B8]">
                    Project description
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="3"
                    required
                    placeholder="Briefly describe your video or 3D project, timeline, and goals..."
                    className="bg-[#0F172A] border border-slate-700/80 text-[#F1F5F9] text-sm px-3.5 py-2.5 rounded-lg focus:outline-none focus:border-[#0EA5FF] resize-none"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0EA5FF] text-[#061321] font-semibold text-sm hover:bg-[#38BDF8] transition-colors"
                  >
                    <span>Get in Touch</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>

                  {formStatus && (
                    <p className="text-xs text-[#38BDF8] leading-snug">{formStatus}</p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <VideoPreviewModal project={activePreview} onClose={() => setActivePreview(null)} />
    </main>
  );
}
