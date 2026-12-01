import React from 'react';
import { personal } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-16 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 pb-12 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="font-heading font-semibold text-lg text-white tracking-tight">
                {personal.fullName}
              </span>
            </div>
            <p className="font-body text-xs text-slate-400 max-w-sm">
              Building web interfaces and backend applications.
            </p>
          </div>

          <div className="flex items-center gap-4 flex-wrap">
            <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-slate-300 hover:text-white no-underline transition-colors">
              GitHub
            </a>
            <a href={personal.socials.linkedin} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-slate-300 hover:text-white no-underline transition-colors">
              LinkedIn
            </a>
            <a href={personal.resume} target="_blank" rel="noopener noreferrer" className="font-body text-xs text-slate-300 hover:text-white no-underline transition-colors">
              Resume
            </a>
            <a href={`mailto:${personal.email}`} className="font-body text-xs text-slate-300 hover:text-white no-underline transition-colors">
              {personal.email}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-body text-slate-400">
          <p>© {year} {personal.fullName}. All rights reserved.</p>
          <p>Built with React, Vite, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
