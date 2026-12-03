function getYouTubeId(rawUrl) {
  if (!rawUrl) return null;
  const match = rawUrl
    .trim()
    .match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
  return match ? match[1] : null;
}

function getInstagramEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  const match = rawUrl
    .trim()
    .match(
      /^https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(p|reel|reels)\/([A-Za-z0-9_-]+)/i
    );
  if (!match) return null;
  const kind = match[1].toLowerCase() === 'p' ? 'p' : 'reel';
  return `https://www.instagram.com/${kind}/${match[2]}/embed/`;
}

export default function VerticalVideoCard({ project, onSelect }) {
  const rawVideoUrl = (project.videoUrl || project.videoURL || '').trim();
  const hasVideoUrl = Boolean(rawVideoUrl);
  const youtubeId = getYouTubeId(rawVideoUrl);
  const instagramEmbedUrl = !youtubeId ? getInstagramEmbedUrl(rawVideoUrl) : null;
  const thumbnailSrc =
    project.thumbnail ||
    (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` : null);
  const hasThumbnail = Boolean(thumbnailSrc);

  return (
    <article
      onClick={() => onSelect && onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onSelect) {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className="group cursor-pointer flex flex-col rounded-xl bg-[#0F172A] border border-slate-800/90 overflow-hidden transition-all duration-300 hover:border-[#0EA5FF]/60 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_rgba(14,165,255,0.25)] focus:outline-none focus:ring-2 focus:ring-[#0EA5FF] w-[72vw] sm:w-[260px] md:w-auto shrink-0 snap-start"
    >
      {/* Native 9:16 Portrait Thumbnail */}
      <div className="aspect-[9/16] w-full relative overflow-hidden bg-[#081729]">
        {hasThumbnail ? (
          <img
            src={thumbnailSrc}
            alt={project.title}
            loading="lazy"
            onLoad={(e) => {
              if (
                youtubeId &&
                e.currentTarget.naturalWidth === 120 &&
                e.currentTarget.src.includes('maxresdefault.jpg')
              ) {
                e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
              }
            }}
            onError={(e) => {
              if (youtubeId && !e.currentTarget.src.includes('hqdefault.jpg')) {
                e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
              }
            }}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : instagramEmbedUrl ? (
          <iframe
            src={instagramEmbedUrl}
            title={project.title}
            loading="lazy"
            scrolling="no"
            className="w-full h-full border-0 pointer-events-none bg-[#081729]"
          />
        ) : (
          <div className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-b from-[#0B1E36] via-[#0F172A] to-[#061321]">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.16) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
            <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-[#0EA5FF]/15 blur-2xl" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#061321]/75 via-transparent to-[#061321]/20" />

        {/* Centered Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#061321]/75 border border-white/25 backdrop-blur-sm flex items-center justify-center text-[#F1F5F9] group-hover:bg-[#0EA5FF] group-hover:text-[#061321] group-hover:border-[#0EA5FF] group-hover:scale-110 transition-all duration-300 shadow-lg">
            <span className="material-symbols-outlined text-[24px] ml-0.5">play_arrow</span>
          </div>
        </div>

        {/* Clearly marked placeholder badge when no real videoUrl is set */}
        {project.isPlaceholder && !hasVideoUrl && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#061321]/85 text-[#94A3B8] border border-slate-700/60">
            Sample Placeholder
          </span>
        )}
      </div>

      {/* Metadata Below Thumbnail */}
      <div className="p-4 flex flex-col gap-2.5 flex-grow justify-between">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8] block mb-1">
            {project.platform || project.category}
          </span>
          <h4 className="font-display text-base font-semibold text-[#F1F5F9] group-hover:text-[#38BDF8] transition-colors">
            {project.title}
          </h4>
          {project.description && (
            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed line-clamp-2 mt-1.5">
              {project.description}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-800/80">
          <div className="flex flex-wrap gap-1.5">
            {project.tools?.map((tool) => (
              <span
                key={tool}
                className="text-[11px] px-2 py-0.5 rounded bg-[#1E293B] text-[#94A3B8] border border-slate-700/40"
              >
                {tool}
              </span>
            ))}
          </div>
          <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#0EA5FF]">
            Preview
            <span className="material-symbols-outlined text-[15px]">play_circle</span>
          </span>
        </div>
      </div>
    </article>
  );
}
