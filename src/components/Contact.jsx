import React, { useState, useEffect, useRef } from 'react';
import { personal } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.08 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const inputCls = `w-full font-body text-sm text-slate-900 bg-white border border-slate-200
                    rounded-xl px-4 py-3.5 outline-none transition-all duration-150
                    placeholder-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-100`;

  return (
    <section id="contact" ref={ref} className="py-28 bg-white text-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left info */}
          <div>
            <div className="reveal">
              <p className="font-body text-xs uppercase tracking-[0.12em] text-slate-500 font-semibold mb-3">
                Contact
              </p>
              <h2 className="font-heading text-3xl lg:text-4xl font-semibold text-slate-900 leading-tight tracking-tight mb-6">
                Get in touch
              </h2>
              <p className="font-body text-base text-slate-600 leading-relaxed mb-10">
                Have a software project, engineering role, or technical consultation in mind? Feel free to reach out via phone, email, or send a message below.
              </p>
            </div>

            {/* Contact items */}
            <div className="reveal reveal-delay-1 flex flex-col gap-3 mb-10">
              <ContactItem label="Email" value={personal.email} href={`mailto:${personal.email}`} />
              <ContactItem label="GitHub" value="Tech-Cryptic" href={personal.socials.github} external />
              <ContactItem label="LinkedIn" value="Gabriel Awoyemi" href={personal.socials.linkedin} external />
              <ContactItem label="Resume" value="View CV (PDF)" href={personal.resume} external />
            </div>

            {/* Availability */}
            <div className="reveal reveal-delay-2 inline-flex items-center gap-3 py-3 border-t border-slate-200">
              <span className="w-2 h-2 rounded-full bg-slate-400 flex-shrink-0" />
              <div>
                <div className="font-heading font-bold text-sm text-slate-900">Available for Opportunities</div>
                <div className="font-body text-xs text-slate-600">Open to full-time roles & high-impact contracts</div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div className="reveal reveal-delay-2">
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm">
              <form id="contact-form" onSubmit={handleSubmit}>
                  <h3 className="font-heading font-semibold text-xl text-slate-900 mb-2">
                    Send Gabriel a message
                  </h3>
                  <p className="font-body text-xs text-slate-500 mb-6">
                    This opens your email client with the message prefilled.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="font-body text-xs font-semibold text-slate-500 block mb-2 uppercase tracking-wide">Your Name</label>
                      <input id="contact-name-input" type="text" name="name" placeholder="John Doe"
                        required value={form.name} onChange={handleChange} className={inputCls} />
                    </div>
                    <div>
                      <label className="font-body text-xs font-semibold text-slate-500 block mb-2 uppercase tracking-wide">Your Email</label>
                      <input id="contact-email-input" type="email" name="email" placeholder="you@company.com"
                        required value={form.email} onChange={handleChange} className={inputCls} />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="font-body text-xs font-semibold text-slate-500 block mb-2 uppercase tracking-wide">Subject</label>
                    <input id="contact-subject-input" type="text" name="subject" placeholder="Project Inquiry / Job Opportunity"
                      required value={form.subject} onChange={handleChange} className={inputCls} />
                  </div>

                  <div className="mb-6">
                    <label className="font-body text-xs font-semibold text-slate-500 block mb-2 uppercase tracking-wide">Message</label>
                    <textarea id="contact-message-input" name="message" rows={4}
                      placeholder="Tell Gabriel about your software requirements..."
                      required value={form.message} onChange={handleChange}
                      className={`${inputCls} resize-none min-h-[120px]`} />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full font-heading text-sm font-medium bg-slate-900 hover:bg-slate-700 text-white py-4 rounded-md transition-colors duration-200 border-0 cursor-pointer"
                  >
                    Open Email Draft →
                  </button>
                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({ label, value, href, external }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="flex items-center gap-4 py-4 border-b border-slate-200 no-underline group"
    >
      <div>
        <div className="font-body text-xs text-slate-500">{label}</div>
        <div className="font-heading text-sm font-medium text-slate-900 group-hover:text-slate-600">{value}</div>
      </div>
      <span className="ml-auto font-body text-slate-400 group-hover:text-slate-900 transition-colors duration-150">↗</span>
    </a>
  );
}
