import { useState, useEffect, useRef } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import KnightcubeLogo from "./KnightcubeLogo";

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState(null); // 'work' | 'apps' | 'resources' | null
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState(null);
  const location = useLocation();
  const dropdownTimeoutRef = useRef(null);

  // Close menus on route change
  useEffect(() => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (menuName) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setActiveDropdown(menuName);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  // Nav item style helper
  const linkClass = ({ isActive }) =>
    `text-[15px] font-medium transition-colors duration-200 py-1.5 ${
      isActive
        ? "text-blue-600 font-semibold"
        : "text-slate-600 hover:text-blue-600"
    }`;

  const isWorkActive =
    location.pathname.startsWith("/videos-edits") ||
    location.pathname.startsWith("/videos") ||
    location.pathname.startsWith("/ar-vr") ||
    location.pathname.startsWith("/animations");

  const isAppsActive = location.pathname.startsWith("/apps");

  const isResourcesActive =
    location.pathname.startsWith("/blog") ||
    location.pathname.startsWith("/archives") ||
    location.pathname.startsWith("/shop") ||
    location.pathname.startsWith("/templates") ||
    location.pathname.startsWith("/guides");

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.02)] transition-all">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 h-20 flex items-center justify-between">
          
          {/* 1. Brand Logo (occupies its own visual space on the left) */}
          <div className="flex items-center shrink-0">
            <KnightcubeLogo isDark={false} />
          </div>

          {/* 2. Primary Navigation (spacious, balanced in center) */}
          <nav className="hidden lg:flex items-center gap-9 xl:gap-10">
            
            {/* --- WORK DROPDOWN --- */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("work")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 text-[15px] font-medium py-1.5 transition-colors group ${
                  activeDropdown === "work" || isWorkActive
                    ? "text-blue-600 font-semibold"
                    : "text-slate-600 hover:text-blue-600"
                }`}
                onClick={() =>
                  setActiveDropdown(activeDropdown === "work" ? null : "work")
                }
              >
                <span>Work</span>
                <span
                  className={`material-symbols-outlined text-[17px] text-slate-400 group-hover:text-blue-600 transition-transform duration-200 ${
                    activeDropdown === "work" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              {activeDropdown === "work" && (
                <div className="absolute top-full left-0 pt-2 w-64 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-slate-100 p-2 overflow-hidden">
                    <Link
                      to="/videos-edits"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">play_circle</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Videos & Edits
                        </div>
                        <div className="text-[11px] text-slate-500">
                          YouTube, podcasts, vlogs & motion graphics
                        </div>
                      </div>
                    </Link>

                    <Link
                      to="/ar-vr"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">view_in_ar</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          3D Work
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Spatial computing, Blender & animation
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* --- SERVICES (Direct Page) --- */}
            <NavLink to="/services" className={linkClass}>
              Services
            </NavLink>

            {/* --- COURSES (Direct Page) --- */}
            <NavLink to="/courses" className={linkClass}>
              Courses
            </NavLink>

            {/* --- APPS DROPDOWN --- */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("apps")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 text-[15px] font-medium py-1.5 transition-colors group ${
                  activeDropdown === "apps" || isAppsActive
                    ? "text-blue-600 font-semibold"
                    : "text-slate-600 hover:text-blue-600"
                }`}
                onClick={() =>
                  setActiveDropdown(activeDropdown === "apps" ? null : "apps")
                }
              >
                <span>Apps</span>
                <span
                  className={`material-symbols-outlined text-[17px] text-slate-400 group-hover:text-blue-600 transition-transform duration-200 ${
                    activeDropdown === "apps" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              {activeDropdown === "apps" && (
                <div className="absolute top-full left-0 pt-2 w-72 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-slate-100 p-2 overflow-hidden">
                    <Link
                      to="/apps"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">apps</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          All Apps
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Complete directory of Knightcube tools
                        </div>
                      </div>
                    </Link>

                    <div className="my-1 border-t border-slate-100/80"></div>

                    <a
                      href="https://sargamflow.knightcube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">graphic_eq</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                          <span>SargamFlow</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded">Live</span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Flute visualizer & sargam notation
                        </div>
                      </div>
                    </a>

                    <a
                      href="https://mba-quiz-practice.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">quiz</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                          <span>MBA Quiz App</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded">Live</span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Adaptive exam prep & analytics
                        </div>
                      </div>
                    </a>

                    <a
                      href="https://studentportal.knightcube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0 group-hover:bg-cyan-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">school</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors flex items-center gap-1">
                          <span>Student Companion</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 bg-emerald-50 text-emerald-600 rounded">Live</span>
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Centralized academic organizer
                        </div>
                      </div>
                    </a>

                    <Link
                      to="/apps"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">build</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Tools & Utilities
                        </div>
                        <div className="text-[11px] text-slate-500">
                          PDF slicer, fleet calculators & workflows
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* --- RESOURCES DROPDOWN --- */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("resources")}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                className={`flex items-center gap-1.5 text-[15px] font-medium py-1.5 transition-colors group ${
                  activeDropdown === "resources" || isResourcesActive
                    ? "text-blue-600 font-semibold"
                    : "text-slate-600 hover:text-blue-600"
                }`}
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "resources" ? null : "resources"
                  )
                }
              >
                <span>Resources</span>
                <span
                  className={`material-symbols-outlined text-[17px] text-slate-400 group-hover:text-blue-600 transition-transform duration-200 ${
                    activeDropdown === "resources" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              {activeDropdown === "resources" && (
                <div className="absolute top-full left-0 pt-2 w-64 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                  <div className="bg-white rounded-2xl shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-slate-100 p-2 overflow-hidden">
                    <Link
                      to="/blog"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">article</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Blog
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Articles, technical breakdowns & thoughts
                        </div>
                      </div>
                    </Link>

                    <Link
                      to="/shop"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">dashboard_customize</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Templates
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Notion systems, Excel sheets & toolkits
                        </div>
                      </div>
                    </Link>

                    <Link
                      to="/archives"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">menu_book</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Guides
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Archival logs, roadmaps & talk slides
                        </div>
                      </div>
                    </Link>

                    <Link
                      to="/shop"
                      className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group"
                      onClick={() => setActiveDropdown(null)}
                    >
                      <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                        <span className="material-symbols-outlined text-[18px]">download</span>
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">
                          Free Resources
                        </div>
                        <div className="text-[11px] text-slate-500">
                          Open source code, starters & assets
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* --- ABOUT (Direct Page) --- */}
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>

          </nav>

          {/* 3. Right Action Area: Let's Talk CTA */}
          <div className="flex items-center gap-4 shrink-0">
            
            {/* Elevated "Let's Talk →" CTA Button */}
            <Link
              to="/contact"
              className="group hidden sm:inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[14px] font-semibold tracking-wide transition-all duration-200 shadow-sm hover:shadow-md hover:shadow-blue-500/25 active:scale-[0.98]"
            >
              <span>Let's Talk</span>
              <span className="material-symbols-outlined text-[16px] transform group-hover:translate-x-1 transition-transform duration-200">
                arrow_forward
              </span>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-[26px]">
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>

          </div>

        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-white z-40 lg:hidden overflow-y-auto px-6 py-6 border-t border-slate-100 animate-in fade-in duration-200">
          <nav className="flex flex-col gap-2">
            
            {/* Work Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileExpandedSection(
                    mobileExpandedSection === "work" ? null : "work"
                  )
                }
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl font-medium text-[16px] text-slate-800 hover:bg-slate-50"
              >
                <span>Work</span>
                <span
                  className={`material-symbols-outlined text-[18px] text-slate-400 transition-transform ${
                    mobileExpandedSection === "work" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {mobileExpandedSection === "work" && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-sm border-l-2 border-slate-100 ml-4 mb-2">
                  <Link
                    to="/videos-edits"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Videos & Edits
                  </Link>
                  <Link
                    to="/ar-vr"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    3D Work
                  </Link>
                </div>
              )}
            </div>

            {/* Services Direct */}
            <NavLink
              to="/services"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 px-3 rounded-xl font-medium text-[16px] ${
                  isActive ? "text-blue-600 bg-blue-50 font-semibold" : "text-slate-800 hover:bg-slate-50"
                }`
              }
            >
              Services
            </NavLink>

            {/* Courses Direct */}
            <NavLink
              to="/courses"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 px-3 rounded-xl font-medium text-[16px] ${
                  isActive ? "text-blue-600 bg-blue-50 font-semibold" : "text-slate-800 hover:bg-slate-50"
                }`
              }
            >
              Courses
            </NavLink>

            {/* Apps Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileExpandedSection(
                    mobileExpandedSection === "apps" ? null : "apps"
                  )
                }
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl font-medium text-[16px] text-slate-800 hover:bg-slate-50"
              >
                <span>Apps</span>
                <span
                  className={`material-symbols-outlined text-[18px] text-slate-400 transition-transform ${
                    mobileExpandedSection === "apps" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {mobileExpandedSection === "apps" && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-sm border-l-2 border-slate-100 ml-4 mb-2">
                  <Link
                    to="/apps"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600 font-semibold"
                  >
                    All Apps
                  </Link>
                  <a
                    href="https://sargamflow.knightcube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    SargamFlow ↗
                  </a>
                  <a
                    href="https://mba-quiz-practice.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    MBA Quiz App ↗
                  </a>
                  <a
                    href="https://studentportal.knightcube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Student Companion ↗
                  </a>
                  <Link
                    to="/apps"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Tools & Utilities
                  </Link>
                </div>
              )}
            </div>

            {/* Resources Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileExpandedSection(
                    mobileExpandedSection === "resources" ? null : "resources"
                  )
                }
                className="w-full flex items-center justify-between py-2.5 px-3 rounded-xl font-medium text-[16px] text-slate-800 hover:bg-slate-50"
              >
                <span>Resources</span>
                <span
                  className={`material-symbols-outlined text-[18px] text-slate-400 transition-transform ${
                    mobileExpandedSection === "resources" ? "rotate-180 text-blue-600" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>
              {mobileExpandedSection === "resources" && (
                <div className="pl-5 pr-2 py-1 space-y-1 text-sm border-l-2 border-slate-100 ml-4 mb-2">
                  <Link
                    to="/blog"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600 font-semibold"
                  >
                    Blog
                  </Link>
                  <Link
                    to="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Templates
                  </Link>
                  <Link
                    to="/archives"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Guides
                  </Link>
                  <Link
                    to="/shop"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block py-2 text-slate-600 hover:text-blue-600"
                  >
                    Free Resources
                  </Link>
                </div>
              )}
            </div>

            {/* About Direct */}
            <NavLink
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-2.5 px-3 rounded-xl font-medium text-[16px] ${
                  isActive ? "text-blue-600 bg-blue-50 font-semibold" : "text-slate-800 hover:bg-slate-50"
                }`
              }
            >
              About
            </NavLink>

          </nav>

          {/* Mobile CTA */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-[15px] shadow-md shadow-blue-500/25 active:scale-[0.98] transition-all"
            >
              <span>Let's Talk</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
