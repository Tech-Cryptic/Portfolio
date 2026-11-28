import React from 'react';

function normalizeUrl(value) {
  if (!value || value === '#') return '';
  const url = String(value).trim();
  if (/^https?:\/\//i.test(url)) return url;
  if (/^\/\//.test(url)) return `https:${url}`;
  return `https://${url}`;
}

function getHost(value) {
  const url = normalizeUrl(value);
  if (!url) return '';
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return '';
  }
}

function hasDetails(project) {
  return Boolean(
    project.description ||
    project.tagline ||
    project.tags?.length ||
    project.caseStudy
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export default function WorkCard({ project, onSelectProject, isFeatured }) {
  if (!project) return null;

  const { title, category, tagline, description, image, tags, liveUrl, githubUrl } = project;
  const liveHref = normalizeUrl(liveUrl);
  const repoHref = normalizeUrl(githubUrl);
  const primaryHref = liveHref || repoHref;
  const primaryLabel = liveHref ? 'Open live project' : 'View repository';
  const host = getHost(liveHref || repoHref);
  const details = hasDetails(project);

  return (
    <article
      className={`group relative bg-white border border-slate-200 overflow-hidden
                  transition-all duration-300 hover:border-slate-400 hover:shadow-lg
                  flex flex-col ${isFeatured ? 'lg:flex-row' : ''}`}
    >
      <div className={`relative overflow-hidden bg-slate-950 ${
        isFeatured ? 'lg:w-7/12 h-64 lg:h-auto min-h-[300px]' : 'h-56 sm:h-64'
      }`}>
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ background: 'radial-gradient(circle at 25% 15%, #1e293b 0%, #020617 65%)' }}
          >
            <span className="font-heading text-7xl sm:text-8xl font-semibold text-white/10 select-none">
              {title?.charAt(0).toUpperCase() || 'G'}
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

        <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 text-slate-900 border border-slate-200 backdrop-blur-md">
          {category || 'Project'}
        </div>

        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          {primaryHref ? (
            <>
              <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-400 text-slate-950">
                {liveHref ? 'Live' : 'Code'}
              </span>
              <span className="font-body text-xs text-white/70 truncate">
                {host}
              </span>
            </>
          ) : (
            <span className="font-body text-xs text-white/70">Project details</span>
          )}
        </div>
      </div>

      <div className={`p-6 sm:p-8 flex flex-col justify-between flex-1 ${isFeatured ? 'lg:w-5/12' : ''}`}>
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight mb-2">
            {title}
          </h3>

          {tagline && (
            <p className="font-body text-xs font-medium text-slate-500 mb-3">
              {tagline}
            </p>
          )}

          {description && (
            <p className="font-body text-sm text-slate-600 leading-relaxed mb-6 line-clamp-3">
              {description}
            </p>
          )}
        </div>

        <div>
          {tags?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-6">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-slate-500 border-r border-slate-300 pr-2 last:border-0"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            {primaryHref && (
              <a
                href={primaryHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 px-5 py-3
                           bg-slate-900 hover:bg-slate-700 text-white font-heading font-medium
                           text-xs transition-colors no-underline"
              >
                {primaryLabel}
                <ArrowIcon />
              </a>
            )}

            {details && onSelectProject && (
              <button
                onClick={() => onSelectProject(project)}
                className="px-5 py-3 font-heading font-medium text-xs text-slate-700
                           border border-slate-300 hover:border-slate-800 hover:text-slate-950
                           transition-colors cursor-pointer bg-transparent"
              >
                Details
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
