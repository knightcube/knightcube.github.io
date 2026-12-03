import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

const allEdits = [
  {
    id: 'student-productivity',
    title: 'Student Productivity System',
    category: 'YouTube Videos',
    duration: '12:34',
    tags: ['YouTube Video', 'Editing', 'Motion Graphics'],
    thumbnailBg: 'from-slate-900 via-blue-950 to-slate-900',
    overlayTitle: 'A BETTER WAY TO STUDY',
    subText: 'System breakdown & workflow',
    image: '/images/student_portal.gif',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: 'fleet-profitability',
    title: 'Fleet Profitability Explained',
    category: 'Explainer Videos',
    duration: '10:18',
    tags: ['Documentary Style', 'Editing', 'Color Grading'],
    thumbnailBg: 'from-amber-950 via-slate-900 to-black',
    overlayTitle: 'THE HIDDEN COSTS OF LOGISTICS',
    subText: 'Diesel, tolls & operational margins',
    image: '/images/ai_transport_mgmt.png',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: 'sargamflow-demo',
    title: 'SargamFlow — Product Demo',
    category: 'Product Videos',
    duration: '03:52',
    tags: ['Product Video', 'Motion Graphics', 'Sound Design'],
    thumbnailBg: 'from-blue-950 via-indigo-950 to-black',
    overlayTitle: 'SARGAMFLOW',
    subText: 'Turn your flute into visual music',
    image: '/images/blog/sargam-flow-1.png',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: 'podcast-multicam',
    title: 'Podcast Editing (Multi-cam)',
    category: 'Podcasts',
    duration: '58:21',
    tags: ['Podcast', 'Multi-cam Edit', 'Audio Cleanup'],
    thumbnailBg: 'from-indigo-950 via-slate-900 to-black',
    overlayTitle: 'GOOD IDEAS BETTER CONVERSATIONS',
    subText: 'Multi-cam pacing & dynamic switching',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: '3d-animation-short',
    title: '3D Animation Short',
    category: 'Motion Graphics',
    duration: '00:32',
    tags: ['3D Animation', 'Rendering', 'Sound Design'],
    thumbnailBg: 'from-neutral-900 via-stone-900 to-black',
    overlayTitle: 'SATISFYING 3D ANIMATION',
    subText: 'Blender physics & particles',
    image: '/images/iiit_vr_research.png',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: 'travel-vlog',
    title: 'Travel Vlog Edit',
    category: 'Vlogs',
    duration: '14:26',
    tags: ['Vlog', 'Editing', 'Color Grading'],
    thumbnailBg: 'from-sky-950 via-slate-900 to-teal-950',
    overlayTitle: 'Spiti Vlog',
    subText: 'Cinematic color & soundscape',
    image: '/images/personal/DSC_7442.JPG',
    link: 'https://youtube.com/@knightcube'
  }
];

const videoTypes = [
  {
    title: 'YouTube Videos',
    description: 'Educational, storytelling, listicles and more.',
    icon: 'smart_display'
  },
  {
    title: 'Podcasts',
    description: 'Multi-cam editing, clean audio, show notes.',
    icon: 'podcasts'
  },
  {
    title: 'Vlogs',
    description: 'Travel, lifestyle, daily vlogs.',
    icon: 'videocam'
  },
  {
    title: 'Short-form Content',
    description: 'Reels, Shorts, TikToks (9:16, 1:1, 16:9).',
    icon: 'movie'
  },
  {
    title: 'Motion Graphics',
    description: 'Explainers, product videos, UI animations.',
    icon: 'category'
  },
  {
    title: 'Thumbnails & Assets',
    description: 'Eye-catching thumbnails and social media assets.',
    icon: 'photo_library'
  }
];


export default function VideosEdits() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    'All',
    'YouTube Videos',
    'Podcasts',
    'Vlogs',
    'Motion Graphics',
    'Shorts',
    'Product Videos',
    'Explainer Videos'
  ];

  const filteredEdits = useMemo(() => {
    return allEdits.filter((item) => {
      const matchCat =
        selectedCategory === 'All' ||
        item.category === selectedCategory ||
        item.tags.includes(selectedCategory);
      const matchQuery =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* 1. HERO SECTION (Dark Aesthetic matching Mockup) */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                VIDEOS & EDITS
              </span>
              <h1 className="text-[42px] sm:text-[56px] lg:text-[66px] font-display font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Ideas, Edited <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">
                  for Impact.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl mb-8 font-normal">
                From YouTube videos to podcasts, vlogs, product demos and motion graphics — I turn raw footage and ideas into clear, engaging and high-quality content.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link
                  to="/contact?subject=video-quote"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
                >
                  <span>Get a Quote</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <a
                  href="https://youtube.com/@knightcube"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">play_circle</span>
                  <span>Watch Showreel</span>
                </a>
              </div>

              {/* 3 Quality Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 w-full text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">bolt</span>
                  <div>
                    <div className="font-semibold text-white">Clean & Engaging</div>
                    <div className="text-[11px] text-slate-400">Keep what matters</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">group</span>
                  <div>
                    <div className="font-semibold text-white">Multi-format</div>
                    <div className="text-[11px] text-slate-400">YouTube, Reels, Ads & more</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">settings</span>
                  <div>
                    <div className="font-semibold text-white">End-to-end Support</div>
                    <div className="text-[11px] text-slate-400">Editing, motion graphics, thumbnails</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Visual: Video Studio Desk Setup */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[400px] p-6 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-md shadow-2xl">
                
                {/* Timeline Monitor Graphic */}
                <div className="aspect-[16/10] bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between mb-4 relative overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                      REC / TIMELINE 4K
                    </span>
                    <span className="text-blue-400">COLOR GRADED</span>
                  </div>

                  {/* Multi-track Timeline Visualization */}
                  <div className="space-y-1.5 my-3">
                    <div className="h-3 bg-blue-600/80 rounded flex items-center px-2 text-[9px] font-mono text-white">
                      V1: Main Cam A-Roll [24fps]
                    </div>
                    <div className="h-3 bg-teal-600/70 rounded flex items-center px-2 text-[9px] font-mono text-white w-4/5">
                      V2: B-Roll & Motion Graphics
                    </div>
                    <div className="h-2.5 bg-purple-600/60 rounded flex items-center px-2 text-[8px] font-mono text-white w-2/3">
                      A1: Dialog Cleanup & EQ
                    </div>
                    <div className="h-2 bg-emerald-600/50 rounded flex items-center px-2 text-[8px] font-mono text-white w-11/12">
                      A2: Sound Design & Foley
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>00:14:26:12</span>
                    <span>100% QUALITY</span>
                  </div>
                </div>

                {/* Desk Signboard Badge */}
                <div className="p-3 bg-slate-950/80 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs text-slate-300 font-mono">
                  <div className="flex flex-col">
                    <span className="font-bold text-white tracking-widest text-[11px]">SHOOT • EDIT</span>
                    <span className="text-[10px] text-blue-400">CREATE • REPEAT</span>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">movie_edit</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. FILTER PILLS & SEARCH BAR */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

          </div>

        </div>
      </section>

      {/* 3. FEATURED WORK: SELECTED EDITS (3x2 Grid) */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                FEATURED WORK
              </span>
              <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight">
                Selected Edits
              </h2>
            </div>
            <a
              href="https://youtube.com/@knightcube"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>View all videos</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>

          {/* 3 Columns Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEdits.map((item) => (
              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-slate-300 transition-all duration-300 group"
              >
                {/* Thumbnail Container */}
                <div className={`relative aspect-[16/10] bg-gradient-to-br ${item.thumbnailBg} overflow-hidden p-5 flex flex-col justify-between`}>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 group-hover:scale-105 transition-all duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                  <div className="relative z-10 flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <span className="material-symbols-outlined text-[18px] ml-0.5">play_arrow</span>
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="font-display font-extrabold text-lg sm:text-xl text-white tracking-tight uppercase leading-tight drop-shadow-md">
                      {item.overlayTitle}
                    </div>
                    <div className="text-[11px] text-slate-300 mt-0.5">
                      {item.subText}
                    </div>
                  </div>

                  <span className="absolute bottom-3 right-3 z-10 bg-black/80 text-white text-[10px] font-mono font-semibold px-2 py-0.5 rounded">
                    {item.duration}
                  </span>
                </div>

                {/* Meta details */}
                <div className="p-5">
                  <h3 className="font-display font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors mb-3">
                    {item.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

      {/* 4. TYPES OF VIDEOS I EDIT */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight mb-2">
              Types of Videos I Edit
            </h2>
            <p className="text-sm text-slate-600">
              Different stories. Different styles. Same attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {videoTypes.map((type, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 flex flex-col justify-between hover:shadow-md hover:border-blue-300 transition-all text-center"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-slate-700 flex items-center justify-center mx-auto mb-4 shadow-xs">
                    <span className="material-symbols-outlined text-[24px]">
                      {type.icon}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-sm text-slate-900 mb-1.5">
                    {type.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {type.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 6. BOTTOM CTA BANNER: NEED A VIDEO EDITOR? */}
      <section className="py-20 bg-[#070a13] text-white relative overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-30 pointer-events-none"></div>
        <div className="hero-glow-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <span className="text-[12px] font-bold tracking-widest text-blue-400 uppercase mb-2 block font-display">
              LET'S CREATE TOGETHER
            </span>
            <h2 className="text-[34px] sm:text-[44px] font-display font-extrabold text-white leading-tight mb-2">
              Need a video editor?
            </h2>
            <p className="text-slate-300 text-sm max-w-lg leading-relaxed">
              Let's discuss your project and bring your ideas to life.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact?subject=video-quote"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
            >
              <span>Get a Quote</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors"
            >
              <span>Send a Message</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
