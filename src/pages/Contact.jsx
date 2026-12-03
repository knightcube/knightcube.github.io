import { useState } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (!endpoint) {
      setStatus('Please configure VITE_FORMSPREE_ENDPOINT in your environment.');
      return;
    }

    try {
      setStatus('Sending...');
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus("Message sent successfully! I'll get back to you soon.");
        form.reset();
      } else {
        setStatus('Oops! There was a problem sending your message.');
      }
    } catch {
      setStatus('Oops! There was a problem sending your message.');
    }
  };

  return (
    <main className="flex-grow pt-28 md:pt-32 pb-24 px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto w-full z-10 relative">
      <header className="mb-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
          Contact
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F1F5F9] mb-4 leading-tight tracking-tight">
          Start a Video Project
        </h1>
        <p className="text-base md:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
          Have footage ready for editing, a commercial brief, or a creative idea to discuss? Send a message below and I&apos;ll get back to you as soon as possible.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-8 bg-[#0F172A] border border-slate-800/90 rounded-2xl p-6 md:p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-[#94A3B8]">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                required
                className="bg-[#061321] border border-slate-700/80 text-[#F1F5F9] p-3 rounded-lg focus:outline-none focus:border-[#0EA5FF] transition-colors"
                placeholder="Your name"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-[#94A3B8]">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="bg-[#061321] border border-slate-700/80 text-[#F1F5F9] p-3 rounded-lg focus:outline-none focus:border-[#0EA5FF] transition-colors"
                placeholder="your@email.com"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="projectType" className="text-sm font-medium text-[#94A3B8]">
                Project Type
              </label>
              <select
                name="projectType"
                id="projectType"
                defaultValue="Video Editing"
                className="bg-[#061321] border border-slate-700/80 text-[#F1F5F9] p-3 rounded-lg focus:outline-none focus:border-[#0EA5FF] transition-colors"
              >
                <option value="Video Editing">Video Editing (Commercial / YouTube / Social)</option>
                <option value="Sound Design">Sound Design</option>
                <option value="Motion Graphics">Motion Graphics</option>
                <option value="3D & VFX">3D Animation &amp; VFX</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-[#94A3B8]">
                Project Details
              </label>
              <textarea
                name="message"
                id="message"
                rows="5"
                required
                className="bg-[#061321] border border-slate-700/80 text-[#F1F5F9] p-3 rounded-lg focus:outline-none focus:border-[#0EA5FF] transition-colors resize-none"
                placeholder="Tell me about your footage, target format, timeline, and references..."
              />
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 bg-[#0EA5FF] text-[#061321] font-semibold text-sm md:text-base hover:bg-[#38BDF8] transition-all duration-200 rounded-lg"
            >
              Send Message
            </button>

            {status && (
              <p className="mt-2 text-sm text-center text-[#38BDF8]">
                {status}
              </p>
            )}
          </form>
        </div>

        {/* Social & Direct Channels */}
        <aside className="lg:col-span-4 flex flex-col gap-5">
          <div className="bg-[#0F172A] border border-slate-800/90 rounded-2xl p-6">
            <h2 className="font-display text-lg font-semibold text-[#F1F5F9] mb-2">
              Connect Online
            </h2>
            <p className="text-sm text-[#94A3B8] mb-5 leading-relaxed">
              Follow KNIGHTCUBE across existing channels for video work, breakdowns, and updates.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="https://youtube.com/@knightcube"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#1E293B]/60 border border-slate-700/50 text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>YouTube</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
              <a
                href="https://linkedin.com/in/knightcube"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#1E293B]/60 border border-slate-700/50 text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>LinkedIn</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
              <a
                href="https://github.com/@knightcube"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#1E293B]/60 border border-slate-700/50 text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
              <a
                href="https://medium.com/@knightcube"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-2.5 rounded-lg bg-[#1E293B]/60 border border-slate-700/50 text-[#F1F5F9] hover:border-[#0EA5FF] hover:text-[#38BDF8] transition-colors"
              >
                <span>Medium</span>
                <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
