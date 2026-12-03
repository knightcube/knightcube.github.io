import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const scrollToTarget = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    const doScroll = () => {
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (location.pathname === '/') {
      doScroll();
    } else {
      navigate('/');
      setTimeout(doScroll, 120);
    }
  };

  const navLinkClass =
    'text-sm font-medium text-[#94A3B8] hover:text-[#F1F5F9] transition-colors duration-200 py-1.5';

  const mobileLinkClass =
    'block text-lg font-medium py-3.5 border-b border-slate-800/80 text-[#F1F5F9] hover:text-[#38BDF8] transition-colors';

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 glass-nav border-b border-slate-800/80">
        <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-3.5 max-w-container-max mx-auto w-full">
          {/* KNIGHTCUBE Logo -> Top of Page */}
          <a
            href="#top"
            onClick={(e) => scrollToTarget(e, 'top')}
            className="z-50 shrink-0"
            aria-label="Rajat Kumar Gupta Home"
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation: Work, Services, About, Contact + Start a Project */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#work"
              onClick={(e) => scrollToTarget(e, 'work')}
              className={navLinkClass}
            >
              Work
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToTarget(e, 'services')}
              className={navLinkClass}
            >
              Services
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToTarget(e, 'about')}
              className={navLinkClass}
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToTarget(e, 'contact')}
              className={navLinkClass}
            >
              Contact
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToTarget(e, 'contact')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0EA5FF] text-[#061321] text-sm font-semibold hover:bg-[#38BDF8] transition-all duration-200"
            >
              <span>Get in Touch</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden z-50 text-[#F1F5F9] hover:text-[#38BDF8] transition-colors p-1"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined text-[28px] block">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-[#061321]/98 backdrop-blur-xl z-40 flex flex-col pt-24 px-6 overflow-y-auto pb-10 md:hidden">
          <div className="flex flex-col gap-1">
            <a
              href="#work"
              onClick={(e) => scrollToTarget(e, 'work')}
              className={mobileLinkClass}
            >
              Work
            </a>
            <a
              href="#services"
              onClick={(e) => scrollToTarget(e, 'services')}
              className={mobileLinkClass}
            >
              Services
            </a>
            <a
              href="#about"
              onClick={(e) => scrollToTarget(e, 'about')}
              className={mobileLinkClass}
            >
              About
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToTarget(e, 'contact')}
              className={mobileLinkClass}
            >
              Contact
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToTarget(e, 'contact')}
              className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0EA5FF] text-[#061321] font-semibold text-base hover:bg-[#38BDF8] transition-colors"
            >
              <span>Get in Touch</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
