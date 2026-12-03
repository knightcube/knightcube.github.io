import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';

const appsList = [
  {
    id: 'sargamflow',
    title: 'SargamFlow',
    status: 'Live',
    statusColor: 'emerald',
    description: "Real-time flute visualizer and automatic sargam notation. Play a song and see what you're playing.",
    categories: ['Creative Tools', 'Education'],
    tags: ['Music', 'Education', 'Tools'],
    openLink: 'https://sargamflow.knightcube.com',
    learnMoreLink: '/blog/sargamflow-flute-visualizer-google-antigravity',
  },
  {
    id: 'mba-quiz',
    title: 'MBA Quiz App',
    status: 'Live',
    statusColor: 'emerald',
    description: 'Topic-wise quizzes, mock tests and performance analytics for management students.',
    categories: ['Education', 'Productivity'],
    tags: ['Education', 'Productivity'],
    openLink: 'https://mba-quiz-practice.vercel.app/',
    learnMoreLink: '/projects/mba-quiz-portal',
  },
  {
    id: 'student-companion',
    title: 'Student Companion',
    status: 'Live',
    statusColor: 'emerald',
    description: 'Your personal study companion for notes, tasks, deadlines and academic organization.',
    categories: ['Education', 'Productivity'],
    tags: ['Education', 'Productivity'],
    openLink: 'https://studentportal.knightcube.com',
    learnMoreLink: 'https://app.notion.com/p/knightcube/MMS-Student-Portal-396733a10ea18060b5b4e40c43a739fa',
  },
  {
    id: 'pdf-tool',
    title: 'PDF Section Tool',
    status: 'Live',
    statusColor: 'emerald',
    description: 'Give a start page and end page, get a new PDF with just that section. A simple tool for a common problem.',
    categories: ['Utilities', 'Productivity'],
    tags: ['Utilities', 'Productivity'],
    openLink: '/contact?subject=pdf-tool',
    learnMoreLink: '/software',
  },
  {
    id: 'fleet-calculator',
    title: 'Fleet Profitability Calculator',
    status: 'Coming Soon',
    statusColor: 'amber',
    description: 'Calculate the true profitability of your trucking operations including fuel, tolls, driver costs, maintenance and more.',
    categories: ['Business', 'Utilities'],
    tags: ['Business', 'Logistics', 'Excel'],
    isNotify: true,
  },
  {
    id: 'more-apps',
    title: 'More Apps Coming Soon',
    status: 'In Progress',
    statusColor: 'blue',
    description: "I'm constantly working on new tools — from AI workflows to creative utilities. Stay tuned!",
    categories: [],
    tags: ['AI', 'Workflows'],
    isNotify: true,
  }
];

const faqs = [
  {
    q: 'Are the apps free to use?',
    a: 'Most Knightcube web tools and productivity utilities are 100% free or offer generous free access for individual students and creators.'
  },
  {
    q: 'Do I need to create an account?',
    a: 'Many tools (like SargamFlow and utility converters) work instantly in your browser without requiring any account sign-up.'
  },
  {
    q: 'Will there be more apps in the future?',
    a: "Yes! New AI tools, workflow automation helpers, and learning utilities are constantly being engineered and deployed."
  }
];

export default function Apps() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', 'Education', 'Productivity', 'Creative Tools', 'Business', 'Utilities'];

  const filteredApps = useMemo(() => {
    return appsList.filter((app) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (app.categories && app.categories.includes(selectedCategory));
      const matchesSearch =
        searchQuery === '' ||
        app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* 1. Apps Hero (Mockup 1) */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                KNIGHTCUBE APPS
              </span>
              <h1 className="text-[40px] sm:text-[54px] lg:text-[62px] font-display font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                Small tools for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  bigger possibilities.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl mb-8">
                Simple, focused applications built from real problems. Tools to help you learn, create, stay organized and get things done.
              </p>

              {/* 3 Quality Badges */}
              <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">bolt</span>
                  <span>Built from real needs</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">group</span>
                  <span>For learners, creators and pros</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-blue-400 text-[18px]">verified</span>
                  <span>Constantly improving</span>
                </div>
              </div>
            </div>

            {/* Right Cube & Quote Visual */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center relative">
              <div className="relative w-64 h-64 flex items-center justify-center animate-float">
                <svg viewBox="0 0 200 200" fill="none" className="w-full h-full drop-shadow-[0_15px_30px_rgba(29,107,243,0.4)]">
                  <polygon points="100,25 170,65 100,105 30,65" fill="#3B82F6" stroke="#93C5FD" strokeWidth="2" />
                  <polygon points="30,65 100,105 100,180 30,140" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="2" />
                  <polygon points="100,105 170,65 170,140 100,180" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
                </svg>
                <div className="absolute -top-3 right-0 font-handwriting text-cyan-300 text-lg rotate-6">
                  Ideas into Tools.
                </div>
              </div>
              <div className="mt-4 max-w-xs text-xs text-slate-400 italic">
                “The best tools are the ones you actually use.”
                <div className="font-semibold text-slate-300 not-italic mt-1">— Knightcube</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Apps Catalog & Filters */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-10">
            <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
              OUR APPS
            </span>
            <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight">
              Built to Solve Real Problems
            </h2>
            <p className="text-[15px] text-slate-500 mt-1">
              Practical applications for learning, productivity and everyday life.
            </p>
          </div>

          {/* Controls Bar: Category Pills & Search */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[240px]">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">
                search
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search apps..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>

          </div>

          {/* Apps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="font-display font-bold text-[19px] text-slate-900 group-hover:text-blue-600 transition-colors">
                      {app.title}
                    </h3>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        app.status === 'Live'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : app.status === 'Coming Soon'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-blue-50 text-blue-700 border border-blue-200'
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <p className="text-[13px] text-slate-600 leading-relaxed mb-6">
                    {app.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {app.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-100">
                  {app.isNotify ? (
                    <button
                      type="button"
                      onClick={() => alert(`We'll notify you when ${app.title} goes live!`)}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 text-xs font-semibold transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">notifications</span>
                      <span>Notify Me</span>
                    </button>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={app.openLink}
                        target={app.openLink.startsWith('http') ? '_blank' : '_self'}
                        rel={app.openLink.startsWith('http') ? 'noopener noreferrer' : ''}
                        className="flex items-center justify-center gap-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-xs"
                      >
                        <span>Open App</span>
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </a>
                      <a
                        href={app.learnMoreLink}
                        className="flex items-center justify-center py-2.5 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 text-xs font-semibold transition-colors"
                      >
                        Learn More
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Why Knightcube Apps? */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mb-14">
            <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display block">
              WHY KNIGHTCUBE APPS?
            </span>
            <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight mb-4">
              Practical. Focused. Useful.
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              These aren't just ideas — they're tools I actually use or wish existed. Built to solve real problems and make everyday work, learning and creating a little bit easier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[20px]">build_circle</span>
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                Solve real problems
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Built from personal needs and real use cases.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[20px]">speed</span>
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                Simple to use
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Clean, minimal and focused on what matters.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[20px]">group</span>
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                For a wide audience
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Useful for students, creators and professionals.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </div>
              <h3 className="font-display font-bold text-base text-slate-900 mb-1">
                Continuously improving
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                New features and new apps in the pipeline.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 4. FAQs & Suggest an App */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* FAQ Accordions (7 cols) */}
            <div className="lg:col-span-7">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display block">
                FAQ
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-display font-extrabold text-slate-900 mb-6">
                Frequently Asked Questions
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      className="w-full flex items-center justify-between p-4 text-left font-semibold text-slate-900 text-sm hover:text-blue-600 transition-colors"
                    >
                      <span>{faq.q}</span>
                      <span className="material-symbols-outlined text-slate-400">
                        {openFaq === idx ? 'remove' : 'add'}
                      </span>
                    </button>
                    {openFaq === idx && (
                      <div className="px-4 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Suggest an App Box (5 cols) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-blue-50 to-indigo-50/40 border border-blue-200/80 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-blue-600 mb-2 block font-display">
                  HAVE AN APP IDEA?
                </span>
                <h3 className="text-[24px] font-display font-extrabold text-slate-900 mb-3">
                  Let's Build It Together
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  If you have a tool idea, a workflow you want to automate, or a problem you wish had a solution, let me know. I'm always looking for new ideas to build.
                </p>
              </div>

              <Link
                to="/contact?subject=app-idea"
                className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm shadow-blue-500/20"
              >
                <span>Suggest an App</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
