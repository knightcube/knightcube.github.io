import { Link } from 'react-router-dom';

const creativePillars = [
  {
    title: 'Video Editing',
    subtitle: 'Primary Offering',
    description:
      'Narrative pacing, commercial cuts, YouTube storytelling, colour grading, and final audio mixing.',
    to: '/video-editing',
    icon: 'movie_edit',
    primary: true,
  },
  {
    title: 'Motion Graphics',
    subtitle: 'Supporting Capability',
    description:
      'Custom title packages, kinetic typography, explainer callouts, and branded transitions.',
    to: '/creative/motion',
    icon: 'animation',
    primary: false,
  },
  {
    title: '3D Animation & Rendering',
    subtitle: 'Supporting Capability',
    description:
      'Blender 3D product renders, camera flythroughs, and visual effects composited into video edits.',
    to: '/creative/3d',
    icon: 'view_in_ar',
    primary: false,
  },
];

export default function CreativeOverview() {
  return (
    <main className="flex-grow pt-28 md:pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full z-10 relative">
      <header className="mb-14 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
          Creative Portfolio
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F1F5F9] tracking-tight mb-4">
          Post-Production &amp; Supporting Visuals
        </h1>
        <p className="text-base md:text-lg text-[#94A3B8] leading-relaxed">
          Video editing sits at the core of KNIGHTCUBE, supported by motion graphics and 3D visuals whenever a story calls for custom visual elements.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {creativePillars.map((pillar) => (
          <Link
            key={pillar.title}
            to={pillar.to}
            className={`group rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
              pillar.primary
                ? 'bg-gradient-to-br from-[#0EA5FF] to-[#0284C7] text-[#061321] shadow-[0_18px_40px_-14px_rgba(14,165,255,0.45)]'
                : 'bg-[#0F172A] border border-slate-800/90 hover:border-[#0EA5FF]/60'
            }`}
          >
            <div>
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                  pillar.primary
                    ? 'bg-[#061321]/15 text-[#061321]'
                    : 'bg-[#1E293B] border border-slate-700/60 text-[#38BDF8]'
                }`}
              >
                <span className="material-symbols-outlined text-[26px]">{pillar.icon}</span>
              </div>

              <span
                className={`text-[11px] font-semibold uppercase tracking-[0.18em] block mb-2 ${
                  pillar.primary ? 'text-[#061321]/80' : 'text-[#38BDF8]'
                }`}
              >
                {pillar.subtitle}
              </span>

              <h2
                className={`font-display text-2xl font-bold mb-3 ${
                  pillar.primary ? 'text-[#061321]' : 'text-[#F1F5F9] group-hover:text-[#38BDF8]'
                }`}
              >
                {pillar.title}
              </h2>

              <p
                className={`text-sm leading-relaxed mb-8 ${
                  pillar.primary ? 'text-[#061321]/85 font-medium' : 'text-[#94A3B8]'
                }`}
              >
                {pillar.description}
              </p>
            </div>

            <span
              className={`inline-flex items-center gap-2 text-sm font-semibold ${
                pillar.primary ? 'text-[#061321]' : 'text-[#0EA5FF]'
              }`}
            >
              <span>Explore {pillar.title}</span>
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}

