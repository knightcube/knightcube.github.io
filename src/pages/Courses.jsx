import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

const allCoursesList = [
  {
    id: 'ai-productivity',
    title: 'AI-Powered Productivity',
    category: 'AI & Productivity',
    level: 'Beginner',
    format: ['Video Lessons', 'Project Files', 'Templates'],
    duration: '5 hours',
    rating: 4.8,
    reviews: 532,
    price: '₹1,499',
    badge: 'Bestseller',
    description: 'Use AI tools to work smarter, automate tasks and get more done.',
    icon: 'smart_toy',
    bgGradient: 'from-blue-600 to-indigo-900',
    status: 'Available'
  },
  {
    id: 'vibe-coding',
    title: 'Vibe Coding with AI',
    category: 'Coding & Development',
    level: 'Beginner',
    format: ['Video Lessons', 'Project Files'],
    duration: '5 hours',
    rating: 4.7,
    reviews: 318,
    price: '₹1,999',
    description: 'Build real applications using modern AI coding tools. No complex setup.',
    icon: 'terminal',
    bgGradient: 'from-slate-900 to-indigo-950',
    status: 'Available'
  },
  {
    id: 'excel-business',
    title: 'Excel for Business Ops',
    category: 'Excel & Business',
    level: 'Beginner',
    format: ['Video Lessons', 'Templates', 'Quizzes'],
    duration: '5 hours',
    rating: 4.8,
    reviews: 421,
    price: '₹1,299',
    description: 'Turn data into insights. Learn Excel for real-world business use cases.',
    icon: 'table_chart',
    bgGradient: 'from-emerald-800 to-teal-950',
    status: 'Available'
  },
  {
    id: 'blender-fundamentals',
    title: 'Blender Fundamentals',
    category: 'Blender & 3D',
    level: 'Beginner',
    format: ['Video Lessons', 'Project Files'],
    duration: '6 hours',
    rating: 4.6,
    reviews: 389,
    price: '₹1,499',
    description: 'Learn 3D modeling, animation and rendering from scratch.',
    icon: 'view_in_ar',
    bgGradient: 'from-orange-800 to-amber-950',
    status: 'Available'
  },
  {
    id: 'youtube-system',
    title: 'YouTube Content System',
    category: 'Content Creation',
    level: 'Beginner',
    format: ['Video Lessons', 'Templates'],
    duration: '4 hours',
    rating: 4.7,
    reviews: 276,
    price: '₹1,499',
    description: 'Plan, create and grow your YouTube channel with a simple system.',
    icon: 'smart_display',
    bgGradient: 'from-red-900 to-neutral-950',
    status: 'Available'
  },
  {
    id: 'notion-students',
    title: 'Notion for Students & Creators',
    category: 'Design & Creativity',
    level: 'Beginner',
    format: ['Video Lessons', 'Templates'],
    duration: '3 hours',
    rating: 4.5,
    reviews: 198,
    price: '₹799',
    description: 'Organize your life, projects and ideas with Notion.',
    icon: 'description',
    bgGradient: 'from-stone-900 to-neutral-900',
    status: 'Available'
  },
  {
    id: 'python-automation',
    title: 'Python for Automation',
    category: 'Coding & Development',
    level: 'Beginner',
    format: ['Video Lessons', 'Project Files'],
    status: 'Coming Soon',
    description: 'Automate repetitive tasks and build useful tools with Python.',
    icon: 'code',
    bgGradient: 'from-blue-900 to-slate-900'
  },
  {
    id: 'fl-studio',
    title: 'FL Studio for Music Production',
    category: 'Design & Creativity',
    level: 'Beginner',
    format: ['Video Lessons', 'Project Files'],
    status: 'Coming Soon',
    description: 'Learn music production from scratch and bring your ideas to life.',
    icon: 'music_note',
    bgGradient: 'from-amber-900 to-orange-950'
  }
];

export default function Courses() {
  const [selectedCategory, setSelectedCategory] = useState('All Courses');
  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedFormats, setSelectedFormats] = useState([]);
  const [sortBy, setSortBy] = useState('Most Popular');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [
    { name: 'All Courses', count: 8 },
    { name: 'AI & Productivity', count: 2 },
    { name: 'Coding & Development', count: 2 },
    { name: 'Excel & Business', count: 1 },
    { name: 'Blender & 3D', count: 1 },
    { name: 'Content Creation', count: 1 },
    { name: 'Design & Creativity', count: 1 }
  ];

  const levels = [
    { name: 'Beginner', count: 6 },
    { name: 'Intermediate', count: 2 },
    { name: 'Advanced', count: 0 }
  ];

  const formats = [
    { name: 'Video Lessons', count: 8 },
    { name: 'Project Files', count: 6 },
    { name: 'Templates', count: 4 },
    { name: 'Quizzes', count: 3 },
    { name: 'Certificate', count: 2 }
  ];

  const toggleLevel = (lvl) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl]
    );
  };

  const toggleFormat = (fmt) => {
    setSelectedFormats((prev) =>
      prev.includes(fmt) ? prev.filter((f) => f !== fmt) : [...prev, fmt]
    );
  };

  const filteredCourses = useMemo(() => {
    return allCoursesList.filter((course) => {
      const matchCat =
        selectedCategory === 'All Courses' || course.category === selectedCategory;
      const matchLvl =
        selectedLevels.length === 0 || selectedLevels.includes(course.level);
      const matchFmt =
        selectedFormats.length === 0 ||
        course.format?.some((f) => selectedFormats.includes(f));
      return matchCat && matchLvl && matchFmt;
    });
  }, [selectedCategory, selectedLevels, selectedFormats]);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* 1. Courses Hero (Mockup 4) */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                KNIGHTCUBE COURSES
              </span>
              <h1 className="text-[40px] sm:text-[54px] lg:text-[62px] font-display font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                Learn practical skills. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Build real things.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl mb-8">
                Project-based courses based on real experience. No fluff, just skills you can actually use.
              </p>

              {/* 4 Feature Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">play_circle</span>
                  <span>Practical projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">all_inclusive</span>
                  <span>Lifetime access</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">schedule</span>
                  <span>Learn at your own pace</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">verified</span>
                  <span>Created by a real builder</span>
                </div>
              </div>
            </div>

            {/* Right Desk Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[360px] p-6 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-md shadow-2xl">
                <div className="w-full aspect-[16/10] bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between relative overflow-hidden mb-4">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>KNIGHTCUBE STUDIO</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  </div>
                  <div className="flex justify-center my-2">
                    <svg viewBox="0 0 100 100" fill="none" className="w-24 h-24">
                      <polygon points="50,15 85,35 50,55 15,35" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1.5" />
                      <polygon points="15,35 50,55 50,92 15,72" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="1.5" />
                      <polygon points="50,55 85,35 85,72 50,92" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono text-center">
                    A CURIOUS MIND BUILDS A BRIGHTER LIFE
                  </div>
                </div>

                {/* Stack of Book Badges */}
                <div className="flex flex-wrap gap-2 text-[11px] font-semibold text-slate-300">
                  <span className="px-2.5 py-1 bg-slate-800 rounded-md">Blender</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-md">Python</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-md">Excel</span>
                  <span className="px-2.5 py-1 bg-slate-800 rounded-md">YouTube</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Catalog with Sidebar Filters (Mockup 4 Layout) */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Filter Sidebar (3 cols) */}
            <aside className="lg:col-span-3 space-y-8">
              
              {/* Category Filter */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-xs font-medium transition-colors ${
                        selectedCategory === cat.name
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className="text-slate-400 text-[11px]">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">
                  Level
                </h3>
                <div className="space-y-2.5">
                  {levels.map((lvl) => (
                    <label
                      key={lvl.name}
                      className="flex items-center justify-between text-xs text-slate-600 cursor-pointer hover:text-slate-900"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedLevels.includes(lvl.name)}
                          onChange={() => toggleLevel(lvl.name)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>{lvl.name}</span>
                      </div>
                      <span className="text-slate-400 text-[11px]">{lvl.count}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Format Filter */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-wider mb-4">
                  Format
                </h3>
                <div className="space-y-2.5">
                  {formats.map((fmt) => (
                    <label
                      key={fmt.name}
                      className="flex items-center justify-between text-xs text-slate-600 cursor-pointer hover:text-slate-900"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedFormats.includes(fmt.name)}
                          onChange={() => toggleFormat(fmt.name)}
                          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>{fmt.name}</span>
                      </div>
                      <span className="text-slate-400 text-[11px]">{fmt.count}</span>
                    </label>
                  ))}
                </div>
              </div>

            </aside>

            {/* Right Course Grid (9 cols) */}
            <div className="lg:col-span-9">
              
              {/* Header Bar */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="font-display font-bold text-xl text-slate-900">
                    All Courses
                  </h2>
                  <span className="text-xs text-slate-500">
                    {filteredCourses.length} courses available
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:border-blue-500"
                  >
                    <option>Most Popular</option>
                    <option>Highest Rated</option>
                    <option>Newest</option>
                  </select>
                </div>
              </div>

              {/* Course Cards Grid (3 columns) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition-all duration-200 group"
                  >
                    {/* Course Graphic */}
                    <div className={`h-36 bg-gradient-to-br ${course.bgGradient} p-4 flex items-center justify-center relative`}>
                      <span className="material-symbols-outlined text-white/80 text-[48px] group-hover:scale-110 transition-transform">
                        {course.icon}
                      </span>
                      {course.badge && (
                        <span className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    {/* Course Meta */}
                    <div className="p-5 flex flex-col flex-1 justify-between">
                      <div>
                        <h3 className="font-display font-bold text-base text-slate-900 mb-1 group-hover:text-blue-600 transition-colors leading-snug">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                          {course.description}
                        </p>
                      </div>

                      <div>
                        {course.rating ? (
                          <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pt-3 border-t border-slate-100">
                            <div className="flex items-center gap-1 text-amber-500 font-semibold">
                              <span className="material-symbols-outlined text-[15px]">star</span>
                              <span>{course.rating}</span>
                              <span className="text-slate-400 font-normal">({course.reviews})</span>
                            </div>
                            <div className="flex items-center gap-1 text-slate-500">
                              <span className="material-symbols-outlined text-[15px]">schedule</span>
                              <span>{course.duration}</span>
                            </div>
                          </div>
                        ) : null}

                        {course.status === 'Coming Soon' ? (
                          <button
                            type="button"
                            onClick={() => alert(`We'll notify you when ${course.title} is released!`)}
                            className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 text-xs font-semibold transition-colors"
                          >
                            <span className="material-symbols-outlined text-[16px]">notifications</span>
                            <span>Notify Me</span>
                          </button>
                        ) : (
                          <div className="flex items-center justify-between gap-3 pt-2">
                            <span className="text-base font-extrabold text-slate-900">
                              {course.price}
                            </span>
                            <Link
                              to={`/checkout/${course.id}`}
                              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
                            >
                              View Course →
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Course Request Banner */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50/50 border border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-extrabold text-xl text-slate-900 mb-1">
                Have a course request?
              </h3>
              <p className="text-sm text-slate-600">
                Let us know what you'd like to learn next.
              </p>
            </div>
            <Link
              to="/contact?subject=course-suggestion"
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-xl bg-white border border-blue-300 hover:border-blue-500 text-blue-600 font-semibold text-sm shadow-xs transition-colors whitespace-nowrap"
            >
              <span>Suggest a Course</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
