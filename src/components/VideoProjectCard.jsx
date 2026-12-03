function getYouTubeId(rawUrl) {
  if (!rawUrl) return null;
  const match = rawUrl
    .trim()
    .match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
    );
  return match ? match[1] : null;
}

export default function VideoProjectCard({ project, onSelect }) {
  const rawVideoUrl = (project.videoUrl || project.videoURL || '').trim();
  const hasVideoUrl = Boolean(rawVideoUrl);
  const youtubeId = getYouTubeId(rawVideoUrl);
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
      className="group cursor-pointer flex flex-col rounded-xl bg-[#0F172A] border border-slate-800/90 overflow-hidden transition-all duration-300 hover:border-[#0EA5FF]/60 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-16px_rgba(14,165,255,0.25)] focus:outline-none focus:ring-2 focus:ring-[#0EA5FF]"
    >
      {/* 16:9 Thumbnail / Preview Frame */}
      <div className="aspect-video w-full relative overflow-hidden bg-[#081729]">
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
        ) : (
          <div className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1E36] via-[#0F172A] to-[#061321]">
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(56,189,248,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.16) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-[#0EA5FF]/15 blur-2xl" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#061321]/90 via-[#061321]/25 to-transparent" />

        {/* Centered Play Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-[#061321]/75 border border-white/25 backdrop-blur-sm flex items-center justify-center text-[#F1F5F9] group-hover:bg-[#0EA5FF] group-hover:text-[#061321] group-hover:border-[#0EA5FF] group-hover:scale-110 transition-all duration-300 shadow-lg">
            <span className="material-symbols-outlined text-[24px] ml-0.5">play_arrow</span>
          </div>
        </div>

        {/* Clearly marked placeholder badge (hidden automatically once a real videoUrl is added) */}
        {project.isPlaceholder && !hasVideoUrl && (
          <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-[#061321]/85 text-[#94A3B8] border border-slate-700/60">
            Sample Placeholder
          </span>
        )}

        {/* Bottom Overlay: Title & Category Tags */}
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#F1F5F9] group-hover:text-[#38BDF8] transition-colors truncate">
              {project.title}
            </h3>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#94A3B8] truncate">
              {project.formatLabel || project.category}
            </p>
          </div>
        </div>
      </div>

      {/* Compact Card Footer */}
      <div className="p-4 sm:p-5 flex flex-col gap-3 flex-grow justify-between">
        <p className="text-sm text-[#94A3B8] leading-relaxed line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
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
