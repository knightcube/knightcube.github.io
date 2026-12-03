import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

const threeDProjects = [
  {
    id: 'spatial-showreel',
    title: 'Spatial Computing Showreel',
    category: 'AR/VR Experiences',
    tags: ['AR/VR', 'Spatial Mapping', 'Hand Tracking'],
    embedUrl: 'https://www.youtube.com/embed/PsxLB0YMSO4',
    description: 'A compilation of core spatial mapping, hand tracking, particle physics, and non-euclidean environment prototypes built across mobile and headset platforms.',
    meta: 'Prototype Showcase • 2019–2025',
    ctaText: 'Watch on YouTube',
    link: 'https://www.youtube.com/watch?v=PsxLB0YMSO4'
  },
  {
    id: 'eurovr-research',
    title: 'Detecting Astigmatism in Human Eye using VR',
    category: 'Research & Prototypes',
    tags: ['Healthcare VR', 'Unity/C#', 'EuroVR 2020'],
    image: '/images/iiit_vr_research.png',
    description: 'Co-authored academic research accepted at EuroVR 2020. Engineered a VR diagnostic application on Oculus Go using Unity and C# to detect astigmatism conditions.',
    meta: 'Research Publication • EuroVR 2020',
    ctaText: 'Read Paper',
    link: 'https://scholar.google.com/citations?user=xJkoJzsAAAAJ&hl=en'
  },
  {
    id: 'satisfying-simulations',
    title: 'Satisfying 3D Physics & Particle Dynamics',
    category: '3D Animations',
    tags: ['Blender 4.x', 'Physics Simulation', 'Geometry Nodes'],
    thumbnailBg: 'from-slate-950 via-indigo-950 to-black',
    overlayTitle: 'PHYSICS SIMULATIONS',
    subText: 'Rigid body collisions & particle flows',
    description: 'Satisfying loop simulations engineered in Blender. Features intricate rigid body mechanics, custom shader nodes, and high-retention audio-visual choreography.',
    meta: 'Animation Series • 280K+ Audience',
    ctaText: 'Watch Short',
    link: 'https://youtube.com/@knightcube'
  },
  {
    id: 'knightcube-3d-identity',
    title: 'Knightcube 3D Isometric Visual Identity',
    category: 'Product Renders',
    tags: ['Blender', 'Product Visualization', 'Lighting & Shading'],
    thumbnailBg: 'from-blue-950 via-slate-900 to-black',
    overlayTitle: 'ISOMETRIC 3D CUBE',
    subText: 'Photorealistic materials & studio lighting',
    description: 'Complete 3D visual language for the Knightcube brand, including procedural metallic shaders, glowing refractive glass, and modular brand compositions.',
    meta: 'Brand Identity • 3D Design',
    ctaText: 'Explore System',
    link: '/about'
  },
  {
    id: 'vuforia-ar-experience',
    title: 'Vuforia & Unity Augmented Reality Experiences',
    category: 'AR/VR Experiences',
    tags: ['Unity', 'Vuforia SDK', 'Mobile AR'],
    thumbnailBg: 'from-purple-950 via-slate-900 to-teal-950',
    overlayTitle: 'AUGMENTED REALITY',
    subText: 'Marker & plane detection SDKs',
    description: 'Explorations in interactive AR experiences for mobile devices, combining plane detection, image targets, and lightweight 3D asset optimization.',
    meta: 'Published Guide • LogRocket',
    ctaText: 'Read Technical Guide',
    link: 'https://blog.logrocket.com/create-ar-experience-unity-vuforia/'
  }
];

const pipelineTools = [
  { name: 'Blender 4.x', icon: 'view_in_ar', color: 'bg-orange-500', detail: 'Modeling, Geometry Nodes & Cycles' },
  { name: 'Unity Engine', icon: 'deployed_code', color: 'bg-slate-800', detail: 'AR/VR & Spatial SDKs' },
  { name: 'Unreal Engine', icon: 'layers', color: 'bg-blue-600', detail: 'Real-time rendering & Lumen' },
  { name: 'Substance 3D', icon: 'texture', color: 'bg-rose-600', detail: 'PBR Material texturing' },
  { name: 'Three.js / WebGL', icon: 'language', color: 'bg-emerald-600', detail: 'Interactive browser 3D' },
  { name: 'DaVinci Resolve', icon: 'movie_filter', color: 'bg-indigo-600', detail: 'Color grading & composition' }
];

export default function ArVrWork() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    'All',
    '3D Animations',
    'AR/VR Experiences',
    'Product Renders',
    'Research & Prototypes'
  ];

  const filteredProjects = useMemo(() => {
    return threeDProjects.filter((item) => {
      const matchCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchQuery =
        searchQuery === '' ||
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* ========================================================= */}
      {/* 1. HERO SECTION (Dark Aesthetic matching Videos & Edits)  */}
      {/* ========================================================= */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                3D & SPATIAL COMPUTING
              </span>
              <h1 className="text-[42px] sm:text-[56px] lg:text-[66px] font-display font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Crafting Depth, Motion & <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">
                  Spatial Realities.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl mb-8 font-normal">
                From cinematic Blender animations and satisfying physics simulations to interactive AR/VR prototypes and published EuroVR spatial research.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link
                  to="/contact?subject=3d-inquiry"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
                >
                  <span>Start a 3D Project</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <a
                  href="#showcase"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-sm transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">play_circle</span>
                  <span>Explore Work</span>
                </a>
              </div>

              {/* 3 Quality Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-slate-800/80 w-full text-xs text-slate-300">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">view_in_ar</span>
                  <div>
                    <div className="font-semibold text-white">Blender & Unity Pipeline</div>
                    <div className="text-[11px] text-slate-400">PBR workflows & procedural geometry</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">deployed_code</span>
                  <div>
                    <div className="font-semibold text-white">Spatial Computing</div>
                    <div className="text-[11px] text-slate-400">EuroVR accepted research & hand-tracking</div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-blue-400 text-[20px] shrink-0 mt-0.5">auto_awesome</span>
                  <div>
                    <div className="font-semibold text-white">Physics Simulations</div>
                    <div className="text-[11px] text-slate-400">Satisfying dynamics & motion design</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Visual: 3D Viewport Simulation Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[400px] p-6 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-md shadow-2xl">
                
                {/* 3D Viewport Frame */}
                <div className="aspect-[16/11] bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between mb-4 relative overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                      CYCLES / SHADER VIEWPORT
                    </span>
                    <span className="text-blue-400">4K RENDER</span>
                  </div>

                  {/* Wireframe 3D Cube Graphic in Viewport */}
                  <div className="flex justify-center my-2 relative">
                    <svg viewBox="0 0 160 160" fill="none" className="w-36 h-36 filter drop-shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                      {/* Isometric Front Faces */}
                      <polygon points="80,20 140,55 80,90 20,55" fill="rgba(59, 130, 246, 0.2)" stroke="#38BDF8" strokeWidth="1.5" />
                      <polygon points="20,55 80,90 80,145 20,110" fill="rgba(29, 78, 216, 0.3)" stroke="#60A5FA" strokeWidth="1.5" />
                      <polygon points="80,90 140,55 140,110 80,145" fill="rgba(30, 58, 138, 0.4)" stroke="#93C5FD" strokeWidth="1.5" />
                      
                      {/* Inner Wireframe Lines */}
                      <line x1="80" y1="20" x2="80" y2="90" stroke="#BAE6FD" strokeDasharray="3 3" strokeWidth="1" />
                      <line x1="20" y1="55" x2="80" y2="90" stroke="#BAE6FD" strokeDasharray="3 3" strokeWidth="1" />
                      <line x1="140" y1="55" x2="80" y2="90" stroke="#BAE6FD" strokeDasharray="3 3" strokeWidth="1" />

                      {/* Vertices Dots */}
                      <circle cx="80" cy="20" r="3" fill="#38BDF8" />
                      <circle cx="140" cy="55" r="3" fill="#38BDF8" />
                      <circle cx="20" cy="55" r="3" fill="#38BDF8" />
                      <circle cx="80" cy="90" r="3" fill="#67E8F9" />
                      <circle cx="80" cy="145" r="3" fill="#38BDF8" />
                      <circle cx="20" cy="110" r="3" fill="#38BDF8" />
                      <circle cx="140" cy="110" r="3" fill="#38BDF8" />
                    </svg>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>VERTS: 42,890</span>
                    <span>SAMPLES: 1024</span>
                  </div>
                </div>

                {/* Viewport Info Pill */}
                <div className="p-3 bg-slate-950/80 border border-slate-800/80 rounded-xl flex items-center justify-between text-xs text-slate-300 font-mono">
                  <div className="flex flex-col">
                    <span className="font-bold text-white tracking-wider text-[11px]">SPATIAL PROTOTYPES</span>
                    <span className="text-[10px] text-blue-400">PHYSICS • AR • VR • 3D</span>
                  </div>
                  <div className="w-7 h-7 rounded-lg bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. FILTER PILLS & SEARCH BAR (High Contrast)              */}
      {/* ========================================================= */}
      <section id="showcase" className="py-12 bg-white border-b border-slate-200">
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
                placeholder="Search 3D & AR/VR projects..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. FEATURED 3D & SPATIAL WORK SHOWCASE                    */}
      {/* ========================================================= */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                FEATURED WORK
              </span>
              <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight">
                Selected 3D & Spatial Projects
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Showing {filteredProjects.length} projects
            </span>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-blue-300 transition-all duration-300 group"
              >
                <div>
                  {/* Media Viewport */}
                  {item.embedUrl ? (
                    <div className="aspect-[16/10] bg-slate-950 overflow-hidden relative">
                      <iframe
                        src={item.embedUrl}
                        title={item.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  ) : item.image ? (
                    <div className="aspect-[16/10] bg-slate-900 overflow-hidden relative">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                    </div>
                  ) : (
                    <div className={`aspect-[16/10] bg-gradient-to-br ${item.thumbnailBg} p-5 flex flex-col justify-between relative overflow-hidden`}>
                      <div className="relative z-10 flex justify-end">
                        <span className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                          <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                        </span>
                      </div>
                      <div className="relative z-10">
                        <div className="font-display font-extrabold text-lg text-white tracking-tight uppercase leading-tight">
                          {item.overlayTitle}
                        </div>
                        <div className="text-[11px] text-slate-300 mt-0.5">
                          {item.subText}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Text Content - HIGH CONTRAST & VISIBLE */}
                  <div className="p-6">
                    <div className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide mb-1.5">
                      {item.meta}
                    </div>
                    <h3 className="font-display font-bold text-[19px] text-slate-900 group-hover:text-blue-600 transition-colors mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-slate-600 leading-relaxed mb-5">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                  <a
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>{item.ctaText}</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. PIPELINE & TOOLING                                     */}
      {/* ========================================================= */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-2 block font-display">
              TECHNICAL ART & REAL-TIME GRAPHICS
            </span>
            <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight mb-3">
              3D & Spatial Pipeline
            </h2>
            <p className="text-sm text-slate-600">
              Modern tooling powering simulations, spatial interaction, and photorealistic asset creation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pipelineTools.map((tool, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 hover:shadow-md hover:border-blue-300 transition-all flex items-start gap-4"
              >
                <div className={`w-12 h-12 rounded-xl ${tool.color} text-white flex items-center justify-center shrink-0 shadow-xs`}>
                  <span className="material-symbols-outlined text-[24px]">
                    {tool.icon}
                  </span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {tool.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. BOTTOM CTA BANNER                                      */}
      {/* ========================================================= */}
      <section className="py-20 bg-[#070a13] text-white relative overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-30 pointer-events-none"></div>
        <div className="hero-glow-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <span className="text-[12px] font-bold tracking-widest text-blue-400 uppercase mb-2 block font-display">
              LET'S BUILD SOMETHING IMMERSIVE
            </span>
            <h2 className="text-[34px] sm:text-[44px] font-display font-extrabold text-white leading-tight mb-2">
              Have a 3D or Spatial Project?
            </h2>
            <p className="text-slate-300 text-sm max-w-lg leading-relaxed">
              From Blender animations and simulation loops to custom AR prototypes and Unity development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <Link
              to="/contact?subject=3d-project"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
            >
              <span>Get in Touch</span>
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