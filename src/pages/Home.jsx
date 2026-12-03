import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [activeTab, setActiveTab] = useState('all');

  const capabilities = [
    {
      title: 'AI Consulting',
      description: 'Identify opportunities, design solutions, automate workflows.',
      icon: 'psychology',
      color: 'from-blue-500/10 to-indigo-500/5',
      iconColor: 'text-blue-600',
      link: '/services'
    },
    {
      title: 'Engineering',
      description: 'Build real apps, prototypes and custom tools.',
      icon: 'code',
      color: 'from-cyan-500/10 to-blue-500/5',
      iconColor: 'text-cyan-600',
      link: '/apps'
    },
    {
      title: 'Design & 3D',
      description: '3D modelling, animation and visual content.',
      icon: 'view_in_ar',
      color: 'from-purple-500/10 to-pink-500/5',
      iconColor: 'text-purple-600',
      link: '/ar-vr'
    },
    {
      title: 'Video Editing',
      description: 'YouTube videos, podcasts, vlogs and marketing content.',
      icon: 'movie',
      color: 'from-rose-500/10 to-orange-500/5',
      iconColor: 'text-rose-600',
      link: '/services'
    },
    {
      title: 'Education',
      description: 'Courses, guides and resources to help you learn and build useful skills.',
      icon: 'menu_book',
      color: 'from-emerald-500/10 to-teal-500/5',
      iconColor: 'text-emerald-600',
      link: '/courses'
    }
  ];

  const featuredProjects = [
    {
      id: 'sargam-flow',
      title: 'SargamFlow',
      description: 'Real-time flute visualizer and automatic sargam notation.',
      tag: 'Software',
      media: '/images/blog/sargam-flow-1.png',
      ctaText: 'Explore',
      link: '/apps'
    },
    {
      id: 'mba-quiz',
      title: 'MBA Quiz App',
      description: 'Adaptive quizzes and progress analytics for management students.',
      tag: 'Web App',
      media: '/images/mba_quiz.gif',
      ctaText: 'Try it',
      link: 'https://mba-quiz-practice.vercel.app/'
    },
    {
      id: 'student-companion',
      title: 'Student Companion',
      description: 'Your study buddy for notes, tasks, reminders and productivity.',
      tag: 'Web App',
      media: '/images/student_portal.gif',
      ctaText: 'Explore',
      link: 'https://studentportal.knightcube.com'
    },
    {
      id: 'fleet-profitability',
      title: 'Fleet Profitability',
      description: 'Analyze trip costs, fuel, tolls and margins for transport businesses.',
      tag: 'Tool',
      media: '/images/ai_transport_mgmt.png',
      ctaText: 'View Template',
      link: '/apps'
    },
    {
      id: '3d-animations',
      title: '3D Animations',
      description: 'Satisfying simulations, product renders and visual stories.',
      tag: 'Content',
      media: '/images/iiit_vr_research.png',
      ctaText: 'Watch on YouTube',
      link: 'https://youtube.com/@knightcube'
    }
  ];

  const popularCourses = [
    {
      id: 'ai-productivity',
      title: 'AI-Powered Productivity',
      description: 'Use AI tools to work smarter every day.',
      rating: '4.8',
      reviews: '1.2K',
      price: '₹1,499',
      badge: 'Bestseller',
      bgGradient: 'from-blue-600 to-indigo-900',
      icon: 'smart_toy'
    },
    {
      id: 'vibe-coding',
      title: 'Vibe Coding with AI',
      description: 'Build real apps and tools using AI.',
      rating: '4.9',
      reviews: '864',
      price: '₹1,999',
      bgGradient: 'from-slate-900 to-indigo-950',
      icon: 'terminal'
    },
    {
      id: 'excel-business',
      title: 'Excel for Business Ops',
      description: 'Analyze data and build dashboards.',
      rating: '4.8',
      reviews: '1.1K',
      price: '₹1,299',
      bgGradient: 'from-emerald-900 to-teal-950',
      icon: 'table_chart'
    },
    {
      id: 'youtube-system',
      title: 'YouTube Content System',
      description: 'Plan, create and grow a YouTube channel.',
      rating: '4.7',
      reviews: '912',
      price: '₹1,499',
      bgGradient: 'from-red-950 to-neutral-900',
      icon: 'smart_display'
    },
    {
      id: 'python-automation',
      title: 'Python for Automation',
      description: 'Automate boring tasks and save time.',
      rating: '4.7',
      reviews: '653',
      price: '₹1,499',
      bgGradient: 'from-amber-950 to-slate-900',
      icon: 'code'
    },
    {
      id: 'blender-fundamentals',
      title: 'Blender Fundamentals',
      description: '3D modeling, animation and rendering.',
      rating: '4.6',
      reviews: '532',
      price: '₹1,499',
      bgGradient: 'from-orange-950 to-slate-900',
      icon: 'view_in_ar'
    }
  ];

  const youtubeVideos = [
    {
      title: 'I Built a Flute Visualizer with AI',
      duration: '12:45',
      views: '23K views',
      time: '1 week ago',
      thumbnail: '/images/blog/sargam-flow-1.png',
      link: 'https://youtube.com/@knightcube'
    },
    {
      title: 'Excel Dashboard for Transport Business',
      duration: '18:32',
      views: '31K views',
      time: '2 weeks ago',
      thumbnail: '/images/ai_transport_mgmt.png',
      link: 'https://youtube.com/@knightcube'
    },
    {
      title: 'Build a Web App with AI (in 1 Hour)',
      duration: '16:08',
      views: '28K views',
      time: '3 weeks ago',
      thumbnail: '/images/student_portal.gif',
      link: 'https://youtube.com/@knightcube'
    },
    {
      title: 'My Blender Workflow for 3D Animations',
      duration: '10:21',
      views: '17K views',
      time: '1 month ago',
      thumbnail: '/images/iiit_vr_research.png',
      link: 'https://youtube.com/@knightcube'
    }
  ];

  const clientTypes = [
    { label: 'Creators', icon: 'videocam' },
    { label: 'Startups', icon: 'rocket_launch' },
    { label: 'Students', icon: 'school' },
    { label: 'Small Businesses', icon: 'storefront' },
    { label: 'Personal Projects', icon: 'lightbulb' }
  ];

  return (
    <main className="min-h-screen bg-white text-slate-900">
      
      {/* ========================================================= */}
      {/* 1. HERO SECTION (Dark Aesthetic from Mockup 2)             */}
      {/* ========================================================= */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 bg-[#070a13] text-white overflow-hidden">
        {/* Ambient Glows & Grid Pattern */}
        <div className="absolute inset-0 dark-hero-grid pointer-events-none opacity-40"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-60"></div>
        <div className="hero-glow-blob -bottom-24 left-10 opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Hero Content (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Eyebrow badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[12px] font-semibold tracking-wider uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                <span>AI CONSULTANT • ENGINEER • DESIGNER • VIDEO EDITOR</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display font-extrabold text-[44px] sm:text-[58px] lg:text-[70px] leading-[1.08] tracking-tight text-white mb-6">
                Ideas into <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400">
                  Real Progress.
                </span>
              </h1>

              {/* Bio Paragraph */}
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-2xl mb-8 font-normal">
                I'm Rajat — an AI consultant, engineer, designer and video editor. I help individuals and businesses use AI, automate workflows, and create high-quality digital content and products.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[15px] transition-all shadow-lg shadow-blue-600/30 active:scale-95"
                >
                  <span>Work With Me</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>

                <Link
                  to="/apps"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-[15px] transition-all active:scale-95"
                >
                  <span>Explore My Work</span>
                </Link>
              </div>

            </div>

            {/* Right Hero Visual (5 cols): 3D Glowing Cube & Capability Tags */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              
              {/* Isometric Pedestal & 3D Cube Graphic */}
              <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
                
                {/* Glowing Base Platform */}
                <div className="absolute w-72 h-72 rounded-full bg-blue-600/15 blur-3xl"></div>
                <div className="absolute inset-x-8 bottom-6 h-28 bg-gradient-to-t from-blue-500/20 via-cyan-500/10 to-transparent rounded-[50%] blur-md transform -rotate-12"></div>

                {/* Central Glowing 3D Cube */}
                <div className="relative z-10 w-48 h-48 animate-float">
                  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full filter drop-shadow-[0_10px_35px_rgba(29,107,243,0.5)]">
                    {/* Top Face */}
                    <polygon points="100,20 175,63 100,106 25,63" fill="#3B82F6" stroke="#93C5FD" strokeWidth="2" />
                    {/* Left Face */}
                    <polygon points="25,63 100,106 100,185 25,142" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="2" />
                    {/* Right Face */}
                    <polygon points="100,106 175,63 175,142 100,185" fill="#1E3A8A" stroke="#3B82F6" strokeWidth="2" />
                    {/* Cube Inner Knight Emblem */}
                    <path d="M100 80 L115 90 L100 135 L85 90 Z" fill="#67E8F9" opacity="0.6" />
                    {/* Neon Light Rays */}
                    <line x1="100" y1="106" x2="100" y2="185" stroke="#93C5FD" strokeWidth="2.5" />
                  </svg>
                </div>

                {/* Floating Capability Cards around the cube */}
                <div className="absolute top-2 left-0 sm:-left-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">psychology</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">AI & Automation</div>
                    <div className="text-[10px] text-slate-400">Ideas to systems</div>
                  </div>
                </div>

                <div className="absolute top-4 right-0 sm:-right-4 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">code</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Web & Apps</div>
                    <div className="text-[10px] text-slate-400">Tools that solve real problems</div>
                  </div>
                </div>

                <div className="absolute top-1/2 -left-6 sm:-left-10 transform -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">view_in_ar</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Design & 3D</div>
                    <div className="text-[10px] text-slate-400">Visuals that communicate</div>
                  </div>
                </div>

                <div className="absolute top-1/2 -right-6 sm:-right-8 transform -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">school</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Education</div>
                    <div className="text-[10px] text-slate-400">Learn. Build. Apply.</div>
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">movie</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Video Editing</div>
                    <div className="text-[10px] text-slate-400">Stories that connect</div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-xl p-2.5 shadow-xl flex items-center gap-2.5 text-xs text-slate-200">
                  <div className="w-7 h-7 rounded-lg bg-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[16px]">music_note</span>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Music & Audio</div>
                    <div className="text-[10px] text-slate-400">Explore. Create. Express.</div>
                  </div>
                </div>

              </div>

              {/* Side Vertical Micro-Tag */}
              <div className="hidden xl:block absolute -right-6 top-1/2 -translate-y-1/2 text-right">
                <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase rotate-90 origin-right">
                  SAME CURIOSITY. MORE POSSIBILITIES.
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* ========================================================= */}
      {/* 2. WHAT I DO SECTION                                      */}
      {/* ========================================================= */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display">
                What I Do
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-display font-extrabold text-slate-900 leading-tight">
                Solve problems.<br />Build useful things.
              </h2>
            </div>
            
            <div className="max-w-md">
              <p className="text-[15px] text-slate-600 leading-relaxed mb-4">
                From AI automation to 3D visuals, from video editing to custom software — I work across technology and creativity to help people and businesses move faster, work smarter and create better.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>More About Me</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          {/* 5 Capability Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {capabilities.map((item, idx) => (
              <Link
                key={idx}
                to={item.link}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-5 group-hover:bg-blue-50 transition-colors`}>
                    <span className={`material-symbols-outlined text-[26px] ${item.iconColor}`}>
                      {item.icon}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-[18px] text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center text-xs font-semibold text-slate-400 group-hover:text-blue-600 transition-colors">
                  <span>Learn more</span>
                  <span className="material-symbols-outlined text-[14px] ml-1">arrow_forward</span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 3. FEATURED PROJECTS: THINGS I'VE BUILT                   */}
      {/* ========================================================= */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display">
                Featured Projects
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-display font-extrabold text-slate-900 leading-tight">
                Things I've Built
              </h2>
              <p className="text-[15px] text-slate-500 mt-1">
                Real projects, real problems, real solutions.
              </p>
            </div>

            <Link
              to="/apps"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>View all projects</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          {/* Projects Horizontal Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:border-slate-300 transition-all duration-300 group"
              >
                {/* Media Container */}
                <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img
                    src={project.media}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold">
                    {project.tag}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[17px] text-slate-900 mb-1.5 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[13px] text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target={project.link.startsWith('http') ? '_blank' : '_self'}
                    rel={project.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-blue-600 hover:text-blue-700 pt-2 border-t border-slate-100"
                  >
                    <span>{project.ctaText}</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 4. POPULAR COURSES SECTION                                */}
      {/* ========================================================= */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-2 font-display">
                Popular Courses
              </div>
              <h2 className="text-[32px] sm:text-[40px] font-display font-extrabold text-slate-900 leading-tight">
                Learn Something Useful
              </h2>
              <p className="text-[15px] text-slate-500 mt-1">
                Project-based courses to help you gain in-demand skills.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>View all courses</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
            {popularCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg hover:border-blue-400 transition-all duration-200 group"
              >
                {/* Course Graphic Preview */}
                <div className={`h-28 bg-gradient-to-br ${course.bgGradient} p-4 flex items-center justify-center relative overflow-hidden`}>
                  <span className="material-symbols-outlined text-white/80 text-[42px] group-hover:scale-110 transition-transform">
                    {course.icon}
                  </span>
                  {course.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      {course.badge}
                    </span>
                  )}
                </div>

                {/* Course Details */}
                <div className="p-4 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display font-bold text-[15px] text-slate-900 mb-1 leading-snug group-hover:text-blue-600 transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-[12px] text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[12px] text-slate-500 mb-3 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-1 text-amber-500 font-semibold">
                        <span className="material-symbols-outlined text-[14px]">star</span>
                        <span>{course.rating}</span>
                        <span className="text-slate-400 font-normal">({course.reviews})</span>
                      </div>
                      <div className="font-bold text-slate-900 text-[14px]">
                        {course.price}
                      </div>
                    </div>

                    <Link
                      to="/courses"
                      className="w-full block text-center py-2 rounded-lg bg-blue-50 group-hover:bg-blue-600 text-blue-700 group-hover:text-white font-semibold text-[13px] transition-colors"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 5. ON YOUTUBE SECTION                                     */}
      {/* ========================================================= */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left YouTube Info (4 cols) */}
            <div className="lg:col-span-4 flex flex-col items-start">
              <div className="flex items-center gap-2 text-red-600 font-display font-bold text-[13px] uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-[20px]">smart_display</span>
                <span>ON YOUTUBE</span>
              </div>
              <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight mb-3">
                Follow the Experiments
              </h2>
              <p className="text-[15px] text-slate-600 leading-relaxed mb-6">
                Tutorials, project breakdowns, AI workflows and ideas I'm exploring. Join thousands of curious builders.
              </p>

              <a
                href="https://youtube.com/@knightcube"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-colors shadow-sm shadow-red-500/20"
              >
                <span className="material-symbols-outlined text-[18px]">play_circle</span>
                <span>Watch on YouTube</span>
              </a>
            </div>

            {/* Right Video Thumbnails Carousel/Grid (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {youtubeVideos.map((video, i) => (
                <a
                  key={i}
                  href={video.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md hover:border-slate-300 transition-all group flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <div className="w-10 h-10 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <span className="material-symbols-outlined text-[20px] ml-0.5">play_arrow</span>
                      </div>
                    </div>
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
                      {video.duration}
                    </span>
                  </div>

                  <div className="p-3 flex flex-col justify-between flex-1">
                    <h4 className="text-[13px] font-bold text-slate-900 group-hover:text-blue-600 line-clamp-2 leading-snug mb-2">
                      {video.title}
                    </h4>
                    <div className="text-[11px] text-slate-500 flex items-center justify-between">
                      <span>{video.views}</span>
                      <span>{video.time}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 6. PEOPLE I'VE WORKED WITH                                 */}
      {/* ========================================================= */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <span className="text-[14px] font-bold uppercase tracking-wider text-slate-800 font-display">
                People I've Worked With
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {clientTypes.map((c, i) => (
                  <div
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-[13px] font-medium shadow-xs"
                  >
                    <span className="material-symbols-outlined text-slate-400 text-[16px]">
                      {c.icon}
                    </span>
                    <span>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial Quote */}
            <div className="max-w-md bg-white border border-slate-200 p-4 rounded-xl shadow-xs">
              <p className="text-[13px] italic text-slate-600 leading-relaxed mb-1">
                "Understands both the technical and creative side. A rare combination."
              </p>
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                — Client Testimonial
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================= */}
      {/* 7. HAVE A PROJECT IN MIND? CTA BANNER                     */}
      {/* ========================================================= */}
      <section className="py-20 bg-[#070a13] text-white relative overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-30 pointer-events-none"></div>
        <div className="hero-glow-blob top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <span className="inline-block text-[12px] font-bold tracking-widest text-blue-400 uppercase mb-3 font-display">
            LET'S BUILD TOGETHER
          </span>
          
          <h2 className="text-[36px] sm:text-[48px] font-display font-extrabold text-white leading-tight mb-4">
            Have a project in mind?
          </h2>
          
          <p className="text-[17px] text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
            Let's discuss how AI, automation and great content can help you move faster and build better.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-[15px] transition-all shadow-lg shadow-blue-600/30 active:scale-95"
            >
              <span>Get in Touch</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-[15px] transition-all active:scale-95"
            >
              <span>View Services</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}