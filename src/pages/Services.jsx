import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const servicesList = [
  {
    icon: 'psychology',
    title: 'AI Consulting & Automation',
    description: 'Identify opportunities, design workflows and implement AI solutions to save time and reduce manual work.',
    link: '/contact?service=ai'
  },
  {
    icon: 'code',
    title: 'Custom Software & Web Apps',
    description: 'Build web apps, internal tools, prototypes and automation systems tailored to your needs.',
    link: '/apps'
  },
  {
    icon: 'view_in_ar',
    title: '3D Design & Animation',
    description: '3D modelling, product renders, animations and visual content using Blender.',
    link: '/ar-vr'
  },
  {
    icon: 'movie',
    title: 'Video Editing & Production',
    description: 'YouTube videos, podcasts, vlogs, explainer videos and short-form content.',
    link: '/contact?service=video'
  },
  {
    icon: 'school',
    title: 'Training & Workshops',
    description: 'Learn AI, Blender, video editing, productivity and more through custom workshops or 1:1 mentoring.',
    link: '/courses'
  }
];

const processSteps = [
  {
    step: '1',
    name: 'Discuss',
    description: 'Understand your goals, challenges and requirements.'
  },
  {
    step: '2',
    name: 'Plan',
    description: 'Propose a solution, timeline and quote.'
  },
  {
    step: '3',
    name: 'Build',
    description: 'Design, develop or create with regular updates.'
  },
  {
    step: '4',
    name: 'Deliver',
    description: 'Launch, handover and provide ongoing support (if needed).'
  }
];

const tools = [
  { name: 'OpenAI', icon: 'smart_toy' },
  { name: 'Python', icon: 'terminal' },
  { name: 'Blender', icon: 'view_in_ar' },
  { name: 'DaVinci Resolve', icon: 'movie_edit' },
  { name: 'Adobe CC', icon: 'palette' },
  { name: 'Notion', icon: 'description' },
  { name: 'AWS', icon: 'cloud' },
  { name: 'Vercel', icon: 'rocket' },
  { name: 'Figma', icon: 'design_services' }
];

const caseStudies = [
  {
    title: 'Fleet Profitability Calculator',
    tag: 'Automation',
    description: 'Excel-based tool to analyze trip costs, fuel, tolls and margins for a transport business.',
    media: '/images/ai_transport_mgmt.png',
    link: '/apps'
  },
  {
    title: 'MBA Quiz App',
    tag: 'Education',
    description: 'Adaptive quizzes and analytics for management students.',
    media: '/images/mba_quiz.gif',
    link: '/projects/mba-quiz-portal'
  },
  {
    title: 'YouTube Content System',
    tag: 'Content',
    description: 'End-to-end editing and workflow setup for a creator’s YouTube channel.',
    media: '/images/blog/sargam-flow-1.png',
    link: 'https://youtube.com/@knightcube'
  }
];

const serviceFaqs = [
  {
    q: 'What types of projects do you take on?',
    a: 'I specialize in AI workflow integrations, custom React/Python web tools, 3D product visualizations, YouTube video post-production, and hands-on developer training.'
  },
  {
    q: 'How do we get started?',
    a: 'Reach out via the contact form or book a 20-minute discovery call. We’ll discuss your goals and I’ll send a clear roadmap and proposal.'
  },
  {
    q: 'What are your rates?',
    a: 'Engagements are structured either as fixed-scope projects with milestone pricing, or on monthly retainers for ongoing development and creative production.'
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Yes, every delivered project includes a transition and post-launch maintenance window, with optional ongoing support retainer.'
  }
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-20">
      
      {/* 1. Services Hero (Mockup 3) */}
      <section className="relative py-20 md:py-28 bg-[#070a13] text-white overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-40 pointer-events-none"></div>
        <div className="hero-glow-blob -top-24 right-1/4 opacity-50"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 flex flex-col items-start">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-400 mb-4 font-display">
                SERVICES
              </span>
              <h1 className="text-[40px] sm:text-[54px] lg:text-[62px] font-display font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                From Ideas to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                  Real Outcomes.
                </span>
              </h1>
              <p className="text-[17px] sm:text-[19px] text-slate-300 leading-relaxed max-w-xl mb-8">
                AI consulting, custom software, 3D design, video editing and more — practical solutions to help you save time, work smarter and create better.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 mb-10">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
                >
                  <span>Book a Call</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </Link>
                <Link
                  to="/apps"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors"
                >
                  <span>View Past Work</span>
                </Link>
              </div>

              {/* 3 Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 w-full text-xs text-slate-300">
                <div>
                  <div className="font-semibold text-white">Practical Solutions</div>
                  <div className="text-[11px] text-slate-400">Real-world impact</div>
                </div>
                <div>
                  <div className="font-semibold text-white">End-to-End Support</div>
                  <div className="text-[11px] text-slate-400">From idea to execution</div>
                </div>
                <div>
                  <div className="font-semibold text-white">Flexible Engagements</div>
                  <div className="text-[11px] text-slate-400">Projects, retainers or hourly</div>
                </div>
              </div>
            </div>

            {/* Right Desk Setup Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] p-6 bg-slate-900/80 border border-slate-800 rounded-3xl backdrop-blur-md shadow-2xl">
                <div className="aspect-[16/10] bg-slate-950 rounded-2xl border border-slate-800 p-4 flex flex-col justify-between mb-4 relative overflow-hidden">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                    <span>TERMINAL / DEV</span>
                    <span className="text-blue-400">DEPLOYED</span>
                  </div>
                  <div className="text-xs text-slate-300 font-mono space-y-1">
                    <p className="text-blue-400">$ knightcube build --prod</p>
                    <p className="text-slate-400">✓ AI agents initialized</p>
                    <p className="text-slate-400">✓ Workflows verified</p>
                    <p className="text-emerald-400">✓ Outcome: +40% efficiency</p>
                  </div>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-400 px-2 font-mono">
                  <span>IDEAS</span>
                  <span>SYSTEMS</span>
                  <span>EXECUTION</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Our Services Grid */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                OUR SERVICES
              </span>
              <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight">
                How I Can Help
              </h2>
            </div>
            <div className="max-w-md">
              <p className="text-sm text-slate-600 leading-relaxed mb-3">
                A mix of technical, creative and strategic services tailored to your needs. Whether you’re a creator, startup or business — let’s build something that works for you.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                <span>Discuss Your Project</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((srv, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition-all group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[24px]">
                      {srv.icon}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">
                    {srv.description}
                  </p>
                </div>

                <Link
                  to={srv.link}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 pt-3 border-t border-slate-100"
                >
                  <span>Learn More</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Our Process: How We Work */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
              OUR PROCESS
            </span>
            <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight mb-2">
              How We Work
            </h2>
            <p className="text-sm text-slate-600">
              A simple and transparent process from idea to execution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processSteps.map((step, i) => (
              <div
                key={i}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between relative"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center mb-5 shadow-sm shadow-blue-500/20">
                    {step.step}
                  </div>
                  <h3 className="font-display font-bold text-base text-slate-900 mb-2">
                    {step.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Tools & Technologies */}
      <section className="py-16 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2 block font-display">
            TOOLS & TECHNOLOGIES
          </span>
          <h3 className="text-2xl font-display font-bold text-slate-900 mb-8">
            Tools I Work With
          </h3>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {tools.map((t, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 shadow-xs hover:border-blue-400 transition-colors"
              >
                <span className="material-symbols-outlined text-blue-600 text-[18px]">
                  {t.icon}
                </span>
                <span>{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Case Studies */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                REAL-WORLD EXAMPLES
              </span>
              <h2 className="text-[32px] sm:text-[38px] font-display font-extrabold text-slate-900 leading-tight">
                Selected Case Studies
              </h2>
            </div>
            <Link
              to="/apps"
              className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <span>View All Case Studies</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div className="aspect-[16/10] bg-slate-900 overflow-hidden">
                  <img
                    src={cs.media}
                    alt={cs.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <span className="text-[11px] font-semibold text-blue-600 uppercase mb-1 block">
                      {cs.tag}
                    </span>
                    <h3 className="font-display font-bold text-base text-slate-900 mb-2">
                      {cs.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                      {cs.description}
                    </p>
                  </div>
                  <a
                    href={cs.link}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 pt-2 border-t border-slate-100"
                  >
                    <span>View Case Study</span>
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Testimonials & FAQs */}
      <section className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Testimonials (5 cols) */}
            <div className="lg:col-span-5">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                CLIENT FEEDBACK
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-display font-extrabold text-slate-900 mb-6">
                What Clients Say
              </h2>

              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center mb-4">
                  A
                </div>
                <p className="text-sm italic text-slate-600 leading-relaxed mb-4">
                  "Knightcube helped us automate a lot of repetitive work using AI. Super easy to work with, understands the problem quickly and delivers practical solutions."
                </p>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Ankit Mehta</div>
                  <div className="text-xs text-slate-500">Founder, Logistics Company</div>
                </div>
              </div>
            </div>

            {/* FAQs (7 cols) */}
            <div className="lg:col-span-7">
              <span className="text-[12px] font-bold uppercase tracking-widest text-blue-600 mb-1 font-display block">
                COMMON QUESTIONS
              </span>
              <h2 className="text-[28px] sm:text-[34px] font-display font-extrabold text-slate-900 mb-6">
                FAQs
              </h2>

              <div className="space-y-3">
                {serviceFaqs.map((faq, idx) => (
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

          </div>
        </div>
      </section>

      {/* 7. Bottom CTA Banner */}
      <section className="py-20 bg-[#070a13] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 dark-hero-grid opacity-30 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-[12px] font-bold tracking-widest text-blue-400 uppercase mb-2 block font-display">
            READY TO WORK TOGETHER?
          </span>
          <h2 className="text-[36px] sm:text-[46px] font-display font-extrabold text-white mb-4">
            Let's Build Something Great.
          </h2>
          <p className="text-slate-300 text-base max-w-lg mx-auto mb-8">
            Have a project in mind? Let’s discuss how AI, automation and great content can help you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all shadow-lg shadow-blue-600/30 active:scale-95"
            >
              <span>Book a Call</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-200 font-semibold text-sm transition-colors"
            >
              <span>Send a Message</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
