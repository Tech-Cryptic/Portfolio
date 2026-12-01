import React, { useEffect, useRef } from 'react';
import { personal, skillCategories } from '../data/portfolioData';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-28 bg-slate-50 text-slate-900 relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div className="reveal max-w-3xl mb-16">
          <p className="font-body text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold mb-3">
            About
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight tracking-tight mb-4">
            How I work
          </h2>
            <p className="font-body text-base sm:text-lg text-slate-600 leading-relaxed">
              I build web interfaces with React and TypeScript, and backend applications with Python and Node.js, focusing on clear UX and reliable delivery.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          <div className="reveal lg:col-span-4 bg-white p-6 border border-slate-200 sticky top-28">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 font-heading font-semibold text-lg">
                G
              </div>
              <div>
                <h3 className="font-heading text-xl font-bold text-slate-900 leading-tight">
                  {personal.fullName}
                </h3>
                <p className="font-body text-xs text-slate-500 mt-0.5">
                  Software Engineer
                </p>
              </div>
            </div>

            <p className="font-body text-sm text-slate-600 leading-relaxed mb-6">
              {personal.bio}
            </p>

            <div className="space-y-3 pt-6 border-t border-slate-100 text-xs font-body text-slate-700 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Location</span>
                <span>{personal.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Email</span>
                <a href={`mailto:${personal.email}`} className="text-slate-700 hover:text-slate-900 no-underline">{personal.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">GitHub</span>
                <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 no-underline">Tech-Cryptic</a>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">LinkedIn</span>
                <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900 no-underline">Gabriel Awoyemi</a>
              </div>
            </div>

            <div className="flex gap-3 flex-col sm:flex-row">
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 font-heading text-xs font-medium bg-slate-900 hover:bg-slate-700 text-white py-3 px-4 rounded-md text-center no-underline transition-colors"
              >
                View Resume
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="flex-1 font-heading text-xs font-medium text-slate-700 border border-slate-300 hover:border-slate-500 py-3 px-4 rounded-md text-center no-underline transition-colors"
              >
                Send Email
              </a>
            </div>
          </div>

          <div className="reveal lg:col-span-8 space-y-6">
            {skillCategories.map((cat) => (
              <div
                key={cat.category}
                className="bg-white p-6 sm:p-8 border border-slate-200"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-slate-900">
                      {cat.category}
                    </h3>
                    <p className="font-body text-xs text-slate-500">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                  {cat.skills.map((s) => (
                    <div
                      key={s.name}
                      className="p-4 bg-slate-50 border border-slate-200"
                    >
                      <div className="mb-2">
                        <span className="font-heading text-sm font-semibold text-slate-900">
                          {s.name}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {s.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-body text-slate-500"
                          >
                            • {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
