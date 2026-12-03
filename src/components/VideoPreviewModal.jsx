import { useEffect } from 'react';
import { Link } from 'react-router-dom';

function getEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  const url = rawUrl.trim();

  // Already an embed URL
  if (
    url.includes('youtube.com/embed/') ||
    url.includes('player.vimeo.com/') ||
    /instagram\.com\/(?:p|reel|reels)\/[^/]+\/embed/i.test(url)
  ) {
    return url;
  }

  // Standard YouTube watch, shortlink, or Shorts URL
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }

  // Instagram Reel / Reels / Post URL
  const igMatch = url.match(
    /^https?:\/\/(?:www\.)?instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(p|reel|reels)\/([A-Za-z0-9_-]+)/i
  );
  if (igMatch) {
    const kind = igMatch[1].toLowerCase() === 'p' ? 'p' : 'reel';
    return `https://www.instagram.com/${kind}/${igMatch[2]}/embed/`;
  }

  // Standard Vimeo URL
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  }

  return null;
}

export default function VideoPreviewModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const rawVideoUrl = (project.videoUrl || project.videoURL || '').trim();
  const hasVideo = Boolean(rawVideoUrl);
  const embedUrl = hasVideo ? getEmbedUrl(rawVideoUrl) : null;
  const isEmbed = Boolean(embedUrl);
  const isInstagram = rawVideoUrl.includes('instagram.com');
  const isPortrait =
    project.orientation === 'portrait' ||
    rawVideoUrl.includes('/shorts/') ||
    rawVideoUrl.includes('instagram.com/reel');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#061321]/90 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
    >
      <div
        className={`w-full ${
          isPortrait ? 'max-w-lg' : 'max-w-4xl'
        } max-h-[92vh] overflow-y-auto bg-[#0F172A] border border-slate-700/60 rounded-xl shadow-2xl`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
              {project.platform || project.formatLabel || project.category}
            </span>
            <h3 className="font-display text-lg md:text-xl font-semibold text-[#F1F5F9]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-9 h-9 rounded-lg bg-[#1E293B] border border-slate-700/60 flex items-center justify-center text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#0EA5FF] transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Video / Placeholder Stage */}
        <div className="w-full bg-[#061321] flex items-center justify-center">
          <div
            className={
              isPortrait
                ? 'aspect-[9/16] w-full max-w-[320px] sm:max-w-[350px] mx-auto relative flex items-center justify-center bg-[#061321]'
                : 'aspect-video w-full relative flex items-center justify-center bg-[#061321]'
            }
          >
          {hasVideo ? (
            isEmbed ? (
              <iframe
                src={embedUrl}
                title={project.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                src={rawVideoUrl}
                poster={project.poster || project.thumbnail || undefined}
                controls
                playsInline
                className="w-full h-full object-contain bg-black"
              />
            )
          ) : (
            <div className="flex flex-col items-center justify-center text-center px-6 py-12 max-w-lg">
              <div className="w-16 h-16 rounded-full bg-[#0EA5FF]/15 border border-[#0EA5FF]/40 flex items-center justify-center mb-5 text-[#0EA5FF]">
                <span className="material-symbols-outlined text-[32px]">play_arrow</span>
              </div>
              <p className="font-display text-lg font-semibold text-[#F1F5F9] mb-2">
                Video Preview Placeholder
              </p>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Add your video URL (YouTube, Vimeo, or MP4 path) to this entry in{' '}
                <code className="text-[#38BDF8] bg-[#1E293B] px-1.5 py-0.5 rounded text-xs">
                  src/data/videoEditingWork.js
                </code>{' '}
                to enable live playback here.
              </p>
            </div>
          )}
          </div>
        </div>

        {/* Footer Metadata */}
        <div
          className={`px-6 py-5 bg-[#0F172A] border-t border-slate-800 flex ${
            isPortrait
              ? 'flex-col items-start'
              : 'flex-col sm:flex-row sm:items-center justify-between'
          } gap-4`}
        >
          <div className="space-y-2">
            {project.description && (
              <p className="text-sm text-[#94A3B8] max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
            {project.tools && project.tools.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] font-medium px-2.5 py-1 rounded bg-[#1E293B] text-[#94A3B8] border border-slate-700/50"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="shrink-0 flex flex-wrap items-center gap-2.5">
            {isInstagram && (
              <a
                href={rawVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#1E293B] border border-slate-700/60 text-[#F1F5F9] font-medium text-sm hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>Open on Instagram</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
            )}
            <Link
              to="/contact"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0EA5FF] text-[#061321] font-semibold text-sm hover:bg-[#38BDF8] transition-colors"
            >
              <span>Request Similar Edit</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

