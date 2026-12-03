import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="w-full py-8 mt-auto border-t border-slate-800/80 bg-[#061321] relative z-10">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <a
          href="#top"
          onClick={(e) => {
            if (window.location.pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Rajat Kumar Gupta Top"
        >
          <BrandLogo />
        </a>

        <p className="text-xs sm:text-sm text-[#94A3B8]">
          Video Editing · 3D &amp; Motion Graphics · Freelance
        </p>

        <div className="flex items-center gap-5 text-xs sm:text-sm text-[#94A3B8]">
          <a
            href="https://youtube.com/@knightcube"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            YouTube
          </a>
          <a
            href="https://linkedin.com/in/knightcube"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#38BDF8] transition-colors"
          >
            LinkedIn
          </a>
          <span className="text-[#94A3B8]/60">
            © {new Date().getFullYear()} Rajat Kumar Gupta
          </span>
        </div>
      </div>
    </footer>
  );
}
