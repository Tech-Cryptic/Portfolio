import React from 'react';
import { personal } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-[78vh] flex items-center bg-white text-slate-900 pt-28 pb-16 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-4xl">
          <p className="font-body text-sm font-medium text-slate-500 mb-5">
            Software Engineer
          </p>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-semibold text-slate-900 leading-[1.08] tracking-tight mb-6">
            {personal.fullName}
          </h1>
          <p className="font-body text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mb-8">
            {personal.headline}
          </p>

          <div className="flex flex-wrap gap-x-8 gap-y-3 mb-10 text-sm text-slate-600">
            <p><span className="font-semibold text-slate-900">Frontend</span> · React · TypeScript · Tailwind</p>
            <p><span className="font-semibold text-slate-900">Backend</span> · Python · Node.js</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              id="hero-view-work-btn"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="font-heading font-medium text-sm bg-slate-900 hover:bg-slate-700 text-white px-6 py-3 rounded-md transition-colors cursor-pointer flex items-center gap-2 border-0"
            >
              Explore Projects
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>

            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading font-medium text-sm text-slate-700 border border-slate-300 hover:border-slate-500 px-6 py-3 rounded-md transition-colors flex items-center no-underline"
            >
              View Resume
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="font-heading font-medium text-sm text-slate-700 border border-slate-300 hover:border-slate-500 px-6 py-3 rounded-md transition-colors flex items-center no-underline"
            >
              Email me
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
