import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getBlogPosts } from '../utils/getBlogPosts';

const categoryMeta = [
  { name: 'All Categories', icon: 'apps' },
  { name: 'AI & Automation', icon: 'psychology' },
  { name: 'Development', icon: 'code' },
  { name: 'Design & 3D', icon: 'view_in_ar' },
  { name: 'Video & Editing', icon: 'movie' },
  { name: 'Productivity', icon: 'check_circle' },
  { name: 'Behind the Scenes', icon: 'visibility' },
  { name: 'Career & Learning', icon: 'school' },
  { name: 'Random Thoughts', icon: 'chat_bubble' }
];

const popularTagsList = [
  'ai',
  'antigravity',
  'productivity',
  'webdev',
  'design',
  'video',
  'automation',
  'blender',
  'youtube',
  'buildinpublic',
  'tools',
  'music',
  'flute',
  'speaking'
];

const matchesCategory = (post, catName) => {
  if (catName === 'All Categories') return true;
  const target = catName.toLowerCase();
  const cat = (post.category || '').toLowerCase();
  const tags = (post.tags || []).map((t) => t.toLowerCase());

  if (target.includes('ai')) {
    return (
      cat.includes('ai') ||
      cat.includes('product') ||
      tags.some((t) => ['ai', 'antigravity', 'gemini', 'flute visualizer'].includes(t))
    );
  }
  if (target.includes('dev')) {
    return (
      cat.includes('dev') ||
      cat.includes('app') ||
      tags.some((t) => ['react', 'webdev', 'antigravity', 'code'].includes(t))
    );
  }
  if (target.includes('design')) {
    return (
      cat.includes('design') ||
      cat.includes('3d') ||
      tags.some((t) => ['3d', 'ar-vr', 'blender', 'design'].includes(t))
    );
  }
  if (target.includes('video')) {
    return (
      cat.includes('video') ||
      tags.some((t) => ['video', 'editing', 'youtube'].includes(t))
    );
  }
  if (target.includes('productivity')) {
    return (
      cat.includes('productivity') ||
      tags.some((t) => ['productivity', 'antigravity', 'education'].includes(t))
    );
  }
  if (target.includes('behind')) {
    return (
      cat.includes('behind') ||
      tags.some((t) => ['behind the scenes', 'buildinpublic'].includes(t))
    );
  }
  if (target.includes('career') || target.includes('learning')) {
    return (
      cat.includes('career') ||
      cat.includes('learn') ||
      tags.some((t) => ['speaking', 'events', 'education'].includes(t))
    );
  }
  if (target.includes('random')) {
    return cat.includes('random') || cat.includes('thought');
  }
  return cat === target;
};

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedTag, setSelectedTag] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Latest');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetched = getBlogPosts();
    setPosts(fetched);
  }, []);

  // Compute Year Counts
  const yearCounts = useMemo(() => {
    const counts = {};
    posts.forEach((p) => {
      const year = p.date ? p.date.split('-')[0] : '2026';
      counts[year] = (counts[year] || 0) + 1;
    });
    const defaultYears = ['2026', '2025', '2024', '2023', '2022'];
    return defaultYears.map((yr) => ({
      year: yr,
      count: counts[yr] || 0
    }));
  }, [posts]);

  // Compute Category Counts
  const categoryCounts = useMemo(() => {
    const counts = {};
    categoryMeta.forEach((cat) => {
      counts[cat.name] = posts.filter((p) => matchesCategory(p, cat.name)).length;
    });
    return counts;
  }, [posts]);

  // Filter and Sort Posts
  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => {
        const postYear = post.date ? post.date.split('-')[0] : '';
        const matchYear = selectedYear === 'All' || postYear === selectedYear;

        const matchCat = matchesCategory(post, selectedCategory);

        const matchTag =
          !selectedTag ||
          (post.tags &&
            post.tags.some(
              (t) => t.toLowerCase() === selectedTag.toLowerCase()
            ));

        const matchSearch =
          !searchQuery.trim() ||
          post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (post.tags &&
            post.tags.some((t) =>
              t.toLowerCase().includes(searchQuery.toLowerCase())
            ));

        return matchYear && matchCat && matchTag && matchSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'Latest') {
          return new Date(b.date) - new Date(a.date);
        } else if (sortBy === 'Oldest') {
          return new Date(a.date) - new Date(b.date);
        }
        return 0;
      });
  }, [posts, selectedCategory, selectedYear, selectedTag, searchQuery, sortBy]);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const getPostReadingTime = (content) => {
    if (!content) return '4 min read';
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  };

  const getPostThumbnail = (post) => {
    if (post.slug === 'sargamflow-flute-visualizer-google-antigravity') {
      return {
        image: '/images/blog/sargamflow-thumb.jpg',
        title: 'SargamFlow',
        subtitle: 'Behind the Build',
        bg: 'from-blue-950 via-slate-900 to-black'
      };
    }
    if (post.slug === 'i-developed-a-students-portal-with-antigravity') {
      return {
        image: '/images/student_portal.gif',
        title: 'Student Portal',
        subtitle: 'From Concept to Launch',
        bg: 'from-indigo-950 via-slate-900 to-black'
      };
    }
    if (post.slug === 'speaking-on-trending-tech-ar-vr-at-iit' || post.slug === 'got-to-post-something') {
      return {
        image: '/images/blog/1783403367155-IMG_20190120_163202.jpg',
        title: 'Speaking at IIT',
        subtitle: 'AR/VR & Future Tech',
        bg: 'from-sky-950 via-slate-900 to-teal-950'
      };
    }
    return {
      image: '/images/blog/blog-hero-desk.jpg',
      title: post.title || 'Journal Entry',
      subtitle: 'Notes from the studio',
      bg: 'from-slate-900 via-indigo-950 to-black'
    };
  };

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* ========================================================= */}
      {/* 1. BLOG HERO (Dark Aesthetic matching mockup)             */}
      {/* ========================================================= */}
      <section className="relative py-20 md:py-24 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-30 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-40"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Hero Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                BLOG
              </span>
              <h1 className="text-[44px] sm:text-[56px] lg:text-[66px] font-display font-extrabold text-white leading-[1.08] tracking-tight mb-6">
                Ideas, Insights <br />
                and{' '}
                <span className="text-[#38bdf8]">
                  Experiments.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl font-normal">
                Thoughts, tutorials, and behind-the-scenes learnings on AI, software engineering, design, video and more.
              </p>
            </div>

            {/* Right Desk Graphic */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-end gap-6">
              <div className="relative w-full max-w-[440px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950">
                <img
                  src="/images/blog/blog-hero-desk.jpg"
                  alt="Knightcube Studio Workspace"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>
              </div>
              
              <div className="hidden xl:flex flex-col text-[11px] font-mono tracking-widest text-slate-400 font-semibold leading-relaxed shrink-0">
                <span>SAME</span>
                <span>CURIOSITY.</span>
                <span className="mt-2">MORE</span>
                <span>PROGRESS.</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. MAIN BLOG LAYOUT (Sidebar + Article Feed)              */}
      {/* ========================================================= */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* ---------------------------------------------------- */}
            {/* LEFT SIDEBAR (4 cols)                                */}
            {/* ---------------------------------------------------- */}
            <aside className="lg:col-span-4 space-y-8">
              
              {/* Search Posts Input */}
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">
                  search
                </span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all shadow-xs"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Archive Box */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/60">
                  <h3 className="font-display font-bold text-[15px] text-slate-900">
                    Archive
                  </h3>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                    ALL TIME
                  </span>
                </div>

                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => setSelectedYear('All')}
                    className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-xs font-medium transition-colors ${
                      selectedYear === 'All'
                        ? 'bg-blue-600 text-white font-semibold shadow-xs'
                        : 'text-slate-600 hover:bg-white hover:text-slate-900'
                    }`}
                  >
                    <span>All Time</span>
                    <span className="text-[11px] opacity-85">({posts.length})</span>
                  </button>

                  {yearCounts.map((item) => (
                    <button
                      key={item.year}
                      type="button"
                      onClick={() => setSelectedYear(item.year)}
                      className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-xs font-medium transition-colors ${
                        selectedYear === item.year
                          ? 'bg-blue-600 text-white font-semibold shadow-xs'
                          : 'text-slate-600 hover:bg-white hover:text-slate-900'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span>{item.year}</span>
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="text-[11px] text-slate-400">({item.count})</span>
                        <span className="material-symbols-outlined text-[16px] text-slate-400">
                          chevron_right
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Categories Box */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <h3 className="font-display font-bold text-[15px] text-slate-900 mb-3 pb-2 border-b border-slate-200/60">
                  Categories
                </h3>
                <div className="space-y-1">
                  {categoryMeta.map((cat) => {
                    const count =
                      cat.name === 'All Categories'
                        ? posts.length
                        : categoryCounts[cat.name] || 0;

                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => setSelectedCategory(cat.name)}
                        className={`w-full flex items-center justify-between py-2 px-3 rounded-xl text-xs font-medium transition-colors ${
                          selectedCategory === cat.name
                            ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200/80'
                            : 'text-slate-600 hover:bg-white hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`material-symbols-outlined text-[18px] ${
                              selectedCategory === cat.name
                                ? 'text-blue-600'
                                : 'text-slate-400'
                            }`}
                          >
                            {cat.icon}
                          </span>
                          <span>{cat.name}</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">
                          ({count})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Popular Tags Box */}
              <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-5 shadow-xs">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/60">
                  <h3 className="font-display font-bold text-[15px] text-slate-900">
                    Popular Tags
                  </h3>
                  {selectedTag && (
                    <button
                      type="button"
                      onClick={() => setSelectedTag(null)}
                      className="text-[11px] text-blue-600 font-semibold hover:underline"
                    >
                      Reset
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {popularTagsList.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() =>
                        setSelectedTag(selectedTag === tag ? null : tag)
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        selectedTag === tag
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>

            </aside>

            {/* ---------------------------------------------------- */}
            {/* RIGHT MAIN FEED (8 cols)                             */}
            {/* ---------------------------------------------------- */}
            <div className="lg:col-span-8">
              
              {/* Feed Header */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-200">
                <div>
                  <h2 className="font-display font-extrabold text-[24px] text-slate-900 leading-tight">
                    Latest Posts
                  </h2>
                  <span className="text-xs text-slate-500">
                    {filteredPosts.length} {filteredPosts.length === 1 ? 'article' : 'articles'} published
                  </span>
                </div>

                {/* Sort dropdown */}
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 shadow-xs"
                  >
                    <option value="Latest">Latest</option>
                    <option value="Oldest">Oldest</option>
                  </select>
                </div>
              </div>

              {/* Feed List */}
              {filteredPosts.length === 0 ? (
                <div className="p-12 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  <span className="material-symbols-outlined text-[36px] text-slate-400 mb-2">
                    article
                  </span>
                  <h3 className="font-display font-bold text-base text-slate-800 mb-1">
                    No articles found
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                    No articles match your active filter criteria. Try clearing search or selecting a different category.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('All Categories');
                      setSelectedYear('All');
                      setSelectedTag(null);
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredPosts.map((post) => {
                    const thumb = getPostThumbnail(post);
                    const readingTime = getPostReadingTime(post.content);

                    return (
                      <article
                        key={post.slug}
                        className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col md:flex-row group"
                      >
                        {/* Thumbnail Viewport */}
                        <div className={`aspect-[16/10] md:w-[280px] shrink-0 bg-gradient-to-br ${thumb.bg} p-5 flex flex-col justify-between relative overflow-hidden`}>
                          {thumb.image && (
                            <img
                              src={thumb.image}
                              alt={post.title}
                              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>

                          <div className="relative z-10 flex justify-end">
                            <span className="w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                              <span className="material-symbols-outlined text-[16px]">article</span>
                            </span>
                          </div>

                          <div className="relative z-10">
                            <div className="font-display font-bold text-base text-white tracking-tight uppercase leading-tight drop-shadow-sm">
                              {thumb.title}
                            </div>
                            <div className="text-[11px] text-slate-200 mt-0.5 drop-shadow-sm">
                              {thumb.subtitle}
                            </div>
                          </div>
                        </div>

                        {/* Article Details */}
                        <div className="p-6 flex flex-col justify-between flex-1">
                          <div>
                            <div className="flex items-center gap-3 mb-2.5">
                              <span className="text-xs font-mono text-slate-400">
                                {post.date}
                              </span>
                              {post.category && (
                                <span className="bg-blue-50 text-blue-600 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
                                  {post.category}
                                </span>
                              )}
                            </div>

                            <Link to={`/blog/${post.slug}`} className="block">
                              <h3 className="font-display font-bold text-[18px] sm:text-[20px] text-slate-900 group-hover:text-blue-600 transition-colors leading-snug mb-2">
                                {post.title}
                              </h3>
                            </Link>

                            <p className="text-[13.5px] text-slate-600 line-clamp-2 leading-relaxed mb-4">
                              {post.excerpt || 'Read the full breakdown, technical insights and learnings inside.'}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                              <span className="material-symbols-outlined text-[16px]">schedule</span>
                              <span>{readingTime}</span>
                            </div>

                            <Link
                              to={`/blog/${post.slug}`}
                              className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold group-hover:translate-x-0.5 transition-transform"
                            >
                              <span>Read Post</span>
                              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Pagination Bar Matching Mockup */}
              <div className="mt-12 pt-6 border-t border-slate-200 flex items-center justify-center gap-2 text-xs font-medium">
                <button
                  type="button"
                  disabled
                  className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 flex items-center justify-center disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </button>
                <button
                  type="button"
                  className="w-8 h-8 rounded-lg bg-blue-600 text-white font-semibold flex items-center justify-center shadow-xs"
                >
                  1
                </button>
                <button
                  type="button"
                  disabled
                  className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 flex items-center justify-center disabled:opacity-40"
                >
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. NEWSLETTER BANNER (STAY IN THE LOOP)                   */}
      {/* ========================================================= */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#f0f6ff] border border-blue-200/80 flex flex-col md:flex-row items-center justify-between gap-8">
            
            <div className="flex items-center gap-5">
              {/* 3D Isometric Blue Cube Logo */}
              <div className="w-14 h-14 shrink-0 flex items-center justify-center">
                <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <polygon points="20,4 35,12.5 20,21 5,12.5" fill="#3B82F6" />
                  <polygon points="5,12.5 20,21 20,36 5,27.5" fill="#1D4ED8" />
                  <polygon points="20,21 35,12.5 35,27.5 20,36" fill="#1E40AF" />
                  <polyline points="5,12.5 20,21 35,12.5" stroke="#93C5FD" strokeWidth="1.2" strokeLinejoin="round" />
                  <line x1="20" y1="21" x2="20" y2="36" stroke="#60A5FA" strokeWidth="1.2" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 block font-display">
                  STAY IN THE LOOP
                </span>
                <h3 className="font-display font-extrabold text-[20px] sm:text-[22px] text-slate-900 leading-tight mb-0.5">
                  Get new posts, projects and resources.
                </h3>
                <p className="text-xs text-slate-600">
                  No spam. Just useful updates.
                </p>
              </div>
            </div>

            {subscribed ? (
              <div className="p-3 bg-white border border-emerald-300 text-emerald-700 rounded-xl text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[16px]">check_circle</span>
                <span>You're in! Check your inbox for updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 min-w-[240px] shadow-xs"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-all shadow-xs flex items-center gap-1.5 whitespace-nowrap active:scale-95"
                >
                  <span>Subscribe</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </form>
            )}

          </div>
        </div>
      </section>

    </main>
  );
}
