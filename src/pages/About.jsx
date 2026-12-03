import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const personalPhotos = [
  { src: "/images/personal/DSC_3993.jpg", caption: "Capturing light & perspectives" },
  { src: "/images/personal/DSC_7442.JPG", caption: "Everyday frames & textures" },
  { src: "/images/personal/IMG_20181103_183229.jpg", caption: "Field notes & exploration" },
  { src: "/images/personal/IMG_20190119_184143.jpg", caption: "Urban architecture & angles" },
  { src: "/images/personal/IMG_20190507_085900.jpg", caption: "Quiet morning observations" },
  { src: "/images/personal/IMG_20190509_213611.jpg", caption: "Night tones & reflections" },
  { src: "/images/personal/IMG_9289.jpg", caption: "Natural elements & geometry" },
  { src: "/images/personal/IMG_9312.jpg", caption: "Spontaneous discoveries" },
];

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-20 right-10 opacity-50"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-3 font-display">
            ABOUT RAJAT KUMAR GUPTA
          </span>
          <h1 className="text-[38px] sm:text-[54px] font-display font-extrabold text-white leading-tight mb-6">
            Bridging Engineering, Design <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              and Real-World Impact.
            </span>
          </h1>
          <p className="text-[17px] sm:text-[19px] text-slate-300 max-w-2xl mx-auto leading-relaxed">
            I build focused software, explore spatial computing & AI systems, and make visual content that clarifies complex ideas.
          </p>
        </div>
      </section>

      {/* Story & Background */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            <div className="md:col-span-5">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-slate-900 aspect-square">
                <img
                  src="/images/personal/Profil_Pic_Round4_flipped.png"
                  alt="Rajat Kumar Gupta"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-bold text-lg">Rajat Kumar Gupta</div>
                  <div className="text-xs text-blue-300">Founder, Knightcube</div>
                </div>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-col gap-5 text-slate-700 leading-relaxed text-[16px]">
              <h2 className="text-[28px] font-display font-bold text-slate-900">
                Curiosity into Craft
              </h2>
              <p>
                My journey spans multiple disciplines: from software engineering and AR/VR spatial computing research at IIIT, to business strategy at IIM Indore, to digital design and YouTube education.
              </p>
              <p>
                I founded <strong>Knightcube</strong> on a simple thesis: <em>The best tools are the ones you actually use</em>. Whether it's building <strong>SargamFlow</strong> for flute enthusiasts, developing the <strong>MBA Quiz Practice Portal</strong> for exam mastery, or publishing hands-on courses, my mission is to build practical things that make life clearer and more effective.
              </p>
              
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 text-center">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-[22px] font-extrabold text-blue-600 font-display">5+</div>
                  <div className="text-[12px] text-slate-500 font-medium">Live Apps</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-[22px] font-extrabold text-blue-600 font-display">100K+</div>
                  <div className="text-[12px] text-slate-500 font-medium">Video Views</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <div className="text-[22px] font-extrabold text-blue-600 font-display">42K+</div>
                  <div className="text-[12px] text-slate-500 font-medium">Article Reads</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Beyond the Code: Personal Gallery (Option B Integration) */}
      <section id="gallery" className="py-20 bg-slate-50/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display block">
              BEYOND THE CODE
            </span>
            <h2 className="text-[32px] sm:text-[40px] font-display font-extrabold text-slate-900 leading-tight mb-4">
              Life, Perspectives & Travel
            </h2>
            <p className="text-[16px] text-slate-600 leading-relaxed">
              When I'm not designing systems or building immersive digital experiences, I'm out exploring the world, capturing moments, and finding inspiration in the everyday.
            </p>
          </div>

          {/* Photo Gallery Grid */}
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {personalPhotos.map((photo, index) => (
              <div
                key={index}
                className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white text-xs font-medium">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-blue-500 text-slate-700 hover:text-blue-600 text-sm font-semibold transition-colors shadow-xs"
            >
              <span>View Full Gallery Archive</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
