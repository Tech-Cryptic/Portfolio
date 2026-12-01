import React, { useState, useEffect } from 'react';
import { personal } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#services' },
  { label: 'Work',         href: '#work' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 border-b border-slate-200 py-3'
          : 'bg-white/95 py-5'
      }`}>
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

          <a href="#" className="flex items-center gap-2.5 no-underline">
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-base text-slate-900 tracking-tight leading-tight">
                {personal.fullName}
              </span>
              <span className="font-body text-xs text-slate-500">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <button
                  onClick={() => go(l.href)}
                  className="font-body text-sm font-medium text-slate-600 hover:text-slate-950 px-3 py-2 transition-colors cursor-pointer bg-transparent border-0"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop Phone / CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs font-medium text-slate-600 hover:text-slate-950 no-underline transition-colors"
            >
              Resume
            </a>
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-xs font-medium text-slate-600 hover:text-slate-950 no-underline transition-colors"
            >
              GitHub
            </a>
            <button
              id="nav-hire-btn"
              onClick={() => go('#contact')}
              className="font-heading text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-slate-600 transition-colors cursor-pointer bg-transparent border-0"
            >
              Contact
            </button>
          </div>

          {/* Hamburger */}
          <button
            id="mobile-menu-btn"
            onClick={() => setMobileOpen(v => !v)}
            className="md:hidden flex flex-col gap-1.5 p-2 bg-transparent border-0 cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className="w-5 h-0.5 bg-slate-900 block rounded" />
            <span className="w-4 h-0.5 bg-slate-500 block rounded" />
            <span className="w-5 h-0.5 bg-slate-900 block rounded" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-4">
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-6 right-6 text-slate-500 text-2xl bg-transparent border-0 cursor-pointer p-2"
          >✕</button>
          
          <div className="text-center mb-4">
            <h3 className="font-heading text-2xl font-semibold text-slate-900">{personal.fullName}</h3>
            <p className="font-body text-xs text-slate-500">{personal.email}</p>
          </div>

          {NAV_LINKS.map(l => (
            <button
              key={l.href}
              onClick={() => go(l.href)}
              className="font-heading text-2xl font-medium text-slate-800 hover:text-slate-500 transition-colors bg-transparent border-0 cursor-pointer py-2"
            >
              {l.label}
            </button>
          ))}
          <a href={personal.resume} target="_blank" rel="noopener noreferrer" className="font-heading text-lg font-medium text-slate-700 no-underline pt-2">Resume</a>
          <a href={personal.socials.github} target="_blank" rel="noopener noreferrer" className="font-heading text-lg font-medium text-slate-700 no-underline">GitHub</a>
        </div>
      )}
    </>
  );
}
