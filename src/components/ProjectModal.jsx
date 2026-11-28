import React, { useEffect } from 'react';

function normalizeUrl(value) {
  if (!value || value === '#') return '';
  const url = String(value).trim();
  if (/^https?:\/\//i.test(url)) return url;
  if (/^\/\//.test(url)) return `https:${url}`;
  return `https://${url}`;
}

function ExternalLink({ href, children, primary }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-6 py-3.5
                  font-heading font-medium text-sm transition-colors no-underline ${
        primary
          ? 'bg-slate-900 hover:bg-slate-700 text-white'
          : 'border border-slate-300 hover:border-slate-800 text-slate-900'
      }`}
    >
      {children}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    </a>
  );
}

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const { title, category, tagline, description, image, tags, caseStudy, liveUrl, githubUrl } = project;
  const liveHref = normalizeUrl(liveUrl);
  const repoHref = normalizeUrl(githubUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10
                 bg-slate-950/70 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white
                   shadow-xl border border-slate-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 hover:bg-white
                     text-slate-900 flex items-center justify-center transition-colors
                     cursor-pointer border border-slate-200"
          aria-label="Close modal"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="relative h-64 sm:h-80 md:h-96 w-full bg-slate-950 overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover object-top opacity-90 transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ background: 'radial-gradient(circle at 25% 15%, #1e293b 0%, #020617 65%)' }}
            >
              <span className="font-heading text-8xl sm:text-9xl font-semibold text-white/10 select-none">
                {title?.charAt(0).toUpperCase() || 'G'}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 text-white">
            {category && (
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-3 py-1 text-xs font-medium uppercase tracking-wider bg-slate-900 text-white">
                  {category}
                </span>
              </div>
            )}
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              {title}
            </h2>
            {tagline && (
              <p className="font-body text-sm sm:text-base text-white/80 max-w-2xl mt-1">
                {tagline}
              </p>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 md:p-10 space-y-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {tags?.length > 0 && (
            <div>
              <h4 className="text-xs uppercase tracking-widest font-heading font-bold text-slate-400 mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 text-xs font-medium bg-slate-100 text-slate-700">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {description && (
            <div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                Project Overview
              </h3>
              <p className="font-body text-base text-slate-600 leading-relaxed">
                {description}
              </p>
            </div>
          )}

          {caseStudy && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              {caseStudy.problem && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                  <h4 className="font-heading text-sm font-semibold text-slate-900 mb-2">
                    The objective
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {caseStudy.problem}
                  </p>
                </div>
              )}

              {caseStudy.solution && (
                <div className="bg-slate-50 p-5 border border-slate-200">
                  <h4 className="font-heading text-sm font-semibold text-slate-900 mb-2">
                    The solution
                  </h4>
                  <p className="font-body text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {caseStudy.solution}
                  </p>
                </div>
              )}
            </div>
          )}

          {caseStudy?.architecture?.length > 0 && (
            <div>
              <h4 className="font-heading text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2">
                {caseStudy.architecture.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700 font-body">
                    <span className="w-5 h-5 text-slate-500 text-xs flex items-center justify-center shrink-0 mt-0.5">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {caseStudy?.outcomes && (
            <div>
              <h4 className="font-heading text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">
                Outcome
              </h4>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                {caseStudy.outcomes}
              </p>
            </div>
          )}

          {(liveHref || repoHref) && (
            <div className="flex flex-wrap gap-4 pt-6 border-t border-slate-200">
              {liveHref && <ExternalLink href={liveHref} primary>Open live project</ExternalLink>}
              {repoHref && <ExternalLink href={repoHref}>View repository</ExternalLink>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
