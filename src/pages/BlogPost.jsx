import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Giscus from '@giscus/react';
import { getBlogPostBySlug, getBlogPosts } from '../utils/getBlogPosts';
import { useEffect, useMemo } from 'react';
import '../markdown.css';

export default function BlogPost() {
  const { slug } = useParams();
  const post = getBlogPostBySlug(slug);
  const allPosts = useMemo(() => getBlogPosts(), []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const readingTime = useMemo(() => {
    if (!post?.content) return '4 min read';
    const words = post.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  }, [post]);

  const otherPosts = useMemo(() => {
    return allPosts.filter((p) => p.slug !== slug).slice(0, 2);
  }, [allPosts, slug]);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-32 pb-20 px-8 bg-white text-slate-900">
        <h1 className="text-4xl font-display font-bold text-slate-900 mb-4">Post Not Found</h1>
        <p className="text-slate-600 mb-6">The article you are looking for does not exist or has been moved.</p>
        <Link 
          to="/blog" 
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-xs"
        >
          Return to Blog
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-28 pb-24">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* 1. TOP BREADCRUMB                                         */}
        {/* ========================================================= */}
        <div className="mb-8">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <span className="material-symbols-outlined text-[18px]">
              arrow_back
            </span>
            Back to Blog
          </Link>
        </div>

        {/* ========================================================= */}
        {/* 2. ARTICLE HEADER META & TITLE                            */}
        {/* ========================================================= */}
        <header className="mb-10 pb-8 border-b border-slate-200">
          
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {post.category && (
              <span className="text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full">
                {post.category}
              </span>
            )}
            <span className="text-xs font-mono text-slate-500 font-medium">
              {post.date}
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <span className="material-symbols-outlined text-[16px] text-slate-400">schedule</span>
              {readingTime}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18] mb-6">
            {post.title}
          </h1>
          
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag) => (
                <span 
                  key={tag} 
                  className="text-xs font-medium text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {post.excerpt && (
            <div className="p-5 rounded-2xl bg-blue-50/60 border-l-4 border-blue-600 text-base sm:text-lg text-slate-700 leading-relaxed font-normal shadow-xs">
              {post.excerpt}
            </div>
          )}

        </header>

        {/* ========================================================= */}
        {/* 3. ARTICLE CONTENT (High Contrast & Clear Readability)    */}
        {/* ========================================================= */}
        <article className="markdown-body">
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={{
              a: ({ node, ...props }) => {
                const href = props.href || '';
                const match = href.match(/^https?:\/\/(www\.)?instagram\.com\/(?:[A-Za-z0-9_.-]+\/)?(p|reel)\/([A-Za-z0-9_-]+)\/?/);
                const isBare = String(props.children).trim() === href;
                
                if (match && isBare) {
                  const embedUrl = `https://www.instagram.com/${match[2]}/${match[3]}/embed/`;
                  return (
                    <span className="flex justify-center my-8">
                      <iframe 
                        src={embedUrl} 
                        title="Instagram Embed"
                        className="w-full max-w-sm h-[580px] rounded-2xl border border-slate-200 shadow-xl bg-slate-900" 
                        frameBorder="0" 
                        scrolling="no" 
                        allowtransparency="true"
                        allow="encrypted-media"
                      />
                    </span>
                  );
                }
                return <a target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold" {...props} />;
              }
            }}
          >
            {post.content}
          </ReactMarkdown>
        </article>

        {/* ========================================================= */}
        {/* 4. AUTHOR BIO CARD                                        */}
        {/* ========================================================= */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <img
            src="/images/personal/IMG_20200827_213903.jpg"
            alt="Rajat Kumar Gupta"
            className="w-20 h-20 rounded-2xl object-cover shrink-0 border border-slate-200 shadow-sm"
          />
          <div className="text-center sm:text-left">
            <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 font-display block mb-1">
              WRITTEN BY
            </span>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-1">
              Rajat Kumar Gupta
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
              Founder at Knightcube. Exploring the frontiers of AI, software engineering, 3D graphics, music and creative technology.
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-blue-600">
              <a href="https://twitter.com/knightcube" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Twitter / X
              </a>
              <span>•</span>
              <a href="https://github.com/knightcube" target="_blank" rel="noopener noreferrer" className="hover:underline">
                GitHub
              </a>
              <span>•</span>
              <a href="https://linkedin.com/in/knightcube" target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* 5. MORE ARTICLES TO READ                                  */}
        {/* ========================================================= */}
        {otherPosts.length > 0 && (
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h3 className="font-display font-bold text-xl text-slate-900 mb-6">
              More From The Studio
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {otherPosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/blog/${p.slug}`}
                  className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-xs font-mono text-slate-400">
                      <span>{p.date}</span>
                      {p.category && (
                        <span className="text-blue-600 font-bold uppercase text-[10px]">
                          • {p.category}
                        </span>
                      )}
                    </div>
                    <h4 className="font-display font-bold text-base text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2 mb-2">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {p.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                    <span>Read Article</span>
                    <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* 6. GISCUS DISCUSSION                                      */}
        {/* ========================================================= */}
        <div className="mt-20 pt-12 border-t border-slate-200">
          <h3 className="font-display font-bold text-2xl text-slate-900 mb-8">
            Discussion
          </h3>
          <Giscus
            id="comments"
            repo="knightcube/knightcube.github.io"
            repoId={import.meta.env.VITE_GISCUS_REPO_ID}
            category="Announcements"
            categoryId={import.meta.env.VITE_GISCUS_CATEGORY_ID}
            mapping="pathname"
            strict="0"
            reactionsEnabled="1"
            emitMetadata="0"
            inputPosition="bottom"
            theme="light"
            lang="en"
            crossorigin="anonymous"
            async
          />
        </div>

      </div>
    </main>
  );
}
