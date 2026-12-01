import React, { useEffect, useRef } from 'react';
import { services } from '../data/portfolioData';

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" ref={ref} className="py-28 bg-white text-slate-900">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="reveal mb-16 max-w-xl">
          <p className="font-body text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold mb-3">
            Skills
          </p>
          <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-slate-900 leading-tight tracking-tight mb-4">
            Areas of focus
          </h2>
            <p className="font-body text-base text-slate-600 leading-relaxed">
              Core areas I focus on when building and shipping web products.
            </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {services.map((svc, i) => (
            <ServiceCard key={svc.id} svc={svc} delay={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ svc, delay }) {
  return (
    <div
      className={`reveal reveal-delay-${Math.min(delay + 1, 6)} border-t border-slate-200 pt-5`}
    >
      <h3 className="font-heading text-lg font-semibold text-slate-900 mb-3 tracking-tight">
        {svc.title}
      </h3>

      <p className="font-body text-sm text-slate-600 leading-relaxed mb-6">
        {svc.description}
      </p>

    </div>
  );
}
