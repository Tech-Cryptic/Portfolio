import React, { useEffect, useMemo, useRef, useState } from 'react';
import { personal, projects } from '../data/portfolioData';
import WorkCard from './WorkCard';

export default function Work({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useRef(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))],
    []
  );

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <section id="work" ref={ref} className="py-28 bg-slate-50/60 text-slate-900 relative">
      <div className="max-w-6xl mx-auto px-6">

        <div className="reveal flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold mb-3">
              Projects
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-tight mb-4">
              Selected work
            </h2>
            <p className="font-body text-base text-slate-600 max-w-lg leading-relaxed">
              Real projects with deployed demos, source code, and implementation details.
            </p>
          </div>

          <div className="flex items-center gap-2.5 border border-slate-200 bg-white px-4 py-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
            <span className="font-body text-xs font-medium text-slate-600">
              {projects.length
                ? `${projects.length} live ${projects.length === 1 ? 'project' : 'projects'}`
                : 'Links coming soon'}
            </span>
          </div>
        </div>

        {projects.length > 1 && categories.length > 1 && (
          <div className="reveal flex gap-2 flex-wrap mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-heading text-xs font-medium px-4 py-2 rounded-md border transition-colors duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-transparent text-slate-600 border-slate-300 hover:border-slate-500 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <EmptyWork email={personal.email} />
        ) : (
          <div className="space-y-8">
            {featured && (
              <WorkCard
                key={featured.id}
                project={featured}
                isFeatured
                onSelectProject={onSelectProject}
              />
            )}

            {rest.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {rest.map((project) => (
                  <WorkCard
                    key={project.id}
                    project={project}
                    onSelectProject={onSelectProject}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="reveal text-center mt-20 pt-16 border-t border-slate-200 max-w-2xl mx-auto">
          <h3 className="font-heading text-2xl font-semibold text-slate-900 mb-3">
            Interested in working together?
          </h3>
          <p className="font-body text-sm text-slate-600 mb-6">
            Get in touch to discuss a role or project.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href={`mailto:${personal.email}`}
              className="font-heading text-sm font-medium text-slate-900 underline underline-offset-4 no-underline"
            >
              Get in touch
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

function EmptyWork({ email }) {
  return (
    <div className="reveal border border-dashed border-slate-300 bg-white p-10 sm:p-14 text-center">
      <div className="w-12 h-12 mx-auto mb-6 flex items-center justify-center bg-slate-900 text-white">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </div>
      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-slate-900 mb-3">
        Verified work is being added
      </h3>
      <p className="font-body text-sm text-slate-600 max-w-lg mx-auto leading-relaxed mb-6">
        Projects appear here only when there is a real deployed link to open. Render-hosted projects work the same way as any other live website link.
      </p>
      <a
        href={`mailto:${email}?subject=Project%20link`}
        className="font-heading text-sm font-medium text-slate-900 underline underline-offset-4 no-underline"
      >
        Send a project link
      </a>
    </div>
  );
}
