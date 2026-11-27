import React, { useState } from 'react';
import { PROJECTS } from '../data/studioData';

const FILTERS = [
  { id: 'all', label: 'All Works' },
  { id: 'residential', label: 'Residential (1-4 BHK)' },
  { id: 'modular', label: 'Modular Kitchens' },
  { id: 'mandir', label: 'Mandir & Jali' },
  { id: 'commercial', label: 'Commercial Fit-outs' },
];

export default function WorkPage({ onSelectProject, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <div className="flex flex-col w-full">
      {/* Editorial Page Intro Section */}
      <section className="px-4 md:px-6 pt-5 pb-6 flex flex-col">
        <div className="flex items-center gap-2 mb-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-secondary" />
          <span className="font-label-sm uppercase tracking-widest text-outline">
            Portfolio &amp; Case Studies
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight mb-2">
          Selected Commissions &amp; Completed Interiors
        </h1>
        <p className="font-body-md text-on-surface-variant font-light leading-relaxed max-w-2xl">
          From bespoke residential turnkey homes to luxury commercial interiors across Delhi NCR and Jaipur.
        </p>

        {/* Horizontal Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-5 pb-1">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`whitespace-nowrap px-4 py-2 rounded font-label-md transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Architectural Showcase Grid */}
      <section className="px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 pb-10">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm border border-outline-variant/25 transition-all duration-300 hover:shadow-md"
          >
            <button
              type="button"
              onClick={() => onSelectProject(project.id)}
              className="relative w-full aspect-[4/3] bg-surface-container overflow-hidden group cursor-pointer text-left"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded text-on-surface font-label-sm uppercase tracking-wider">
                {project.location}
              </div>
              <div
                className={`absolute bottom-3 right-3 px-2.5 py-1 rounded font-label-sm uppercase tracking-wider flex items-center gap-1 ${project.badgeTone}`}
              >
                {project.badgeIcon && (
                  <span className="material-symbols-outlined text-[14px]">
                    {project.badgeIcon}
                  </span>
                )}
                <span>{project.badge}</span>
              </div>
            </button>

            <div className="p-4 md:p-5 flex-1 flex flex-col justify-between bg-surface-container-low">
              <div>
                <div className="flex items-center justify-between text-on-surface-variant font-label-sm uppercase tracking-wider mb-1">
                  <span>{project.materialLabel}</span>
                  <span className={`${project.rightLabelTone} font-semibold`}>
                    {project.rightLabel}
                  </span>
                </div>
                <h2 className="font-headline-sm text-on-surface leading-snug mb-2">
                  {project.title}
                </h2>
                <p className="font-body-sm text-on-surface-variant line-clamp-2 mb-3">
                  {project.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/25 text-on-surface">
                <div className="flex items-center gap-1.5 font-label-md text-on-surface-variant">
                  <span className="material-symbols-outlined text-[18px] text-secondary">
                    {project.footerIcon}
                  </span>
                  <span>{project.footerLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="inline-flex items-center gap-1 font-label-md text-primary uppercase font-semibold hover:text-primary-container cursor-pointer"
                >
                  <span>Explore Case</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Workshop Benchmarks */}
      <section className="bg-surface-container-low px-4 md:px-6 py-8 flex flex-col mb-8 rounded-none md:rounded-xl md:mx-6 border-y md:border border-outline-variant/25">
        <div className="flex flex-col mb-5 text-center">
          <span className="font-label-sm uppercase tracking-widest text-outline mb-1">
            Workshop Benchmarks
          </span>
          <h2 className="font-headline-sm text-on-surface">
            Precision Carpentry. Real Proof.
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2.5 max-w-2xl mx-auto w-full">
          <div className="flex flex-col items-center justify-center p-3.5 rounded bg-surface-container text-center">
            <span className="font-headline-md text-primary font-bold">150+</span>
            <span className="font-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
              Homes Crafted
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-3.5 rounded bg-surface-container text-center">
            <span className="font-headline-md text-secondary font-bold">10-Yr</span>
            <span className="font-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
              Durability Guarantee
            </span>
          </div>
          <div className="flex flex-col items-center justify-center p-3.5 rounded bg-surface-container text-center">
            <div className="flex items-center justify-center text-primary">
              <span className="font-headline-md font-bold">4.9</span>
              <span className="material-symbols-outlined icon-filled text-[16px] ml-0.5 text-primary">
                star
              </span>
            </div>
            <span className="font-label-sm uppercase text-on-surface-variant mt-1 leading-tight">
              Architect Rating
            </span>
          </div>
        </div>

        <div className="mt-5 pt-3 flex flex-col md:flex-row gap-3 md:gap-6 max-w-3xl mx-auto">
          <div className="flex items-start gap-2.5 flex-1">
            <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
              verified
            </span>
            <p className="font-body-sm text-on-surface-variant">
              <strong className="text-on-surface font-medium">Borer &amp; Termite Certified:</strong>{' '}
              Boiling water resistant (BWR/BWP) calibrated plywood base with authentic seasoned hardwood faces.
            </p>
          </div>
          <div className="flex items-start gap-2.5 flex-1">
            <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">
              straighten
            </span>
            <p className="font-body-sm text-on-surface-variant">
              <strong className="text-on-surface font-medium">Sub-Millimeter Joinery:</strong>{' '}
              CNC sizing combined with master craftsman hand-chiseling for laser-tight mortise-and-tenon seams.
            </p>
          </div>
        </div>
      </section>

      {/* Story Teaser + Conversion CTA Card */}
      <section className="px-4 md:px-6 pb-8 grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-5 p-5 rounded-xl bg-secondary text-on-secondary flex flex-col justify-between shadow-sm">
          <div>
            <span className="font-label-sm uppercase tracking-widest text-secondary-fixed">
              Master Artisan Lineage
            </span>
            <h2 className="font-headline-sm text-on-secondary mt-1 mb-2">
              Honoring the Spirit of Hand-Joinery
            </h2>
            <p className="font-body-sm text-secondary-fixed/90 leading-relaxed">
              Meet Master Carpenter Anup Sharma and explore our 12+ years of traditional Tarkashi inlay and sustainable hardwood craft.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className="mt-4 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-surface text-secondary font-label-md uppercase tracking-wider font-semibold hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            <span>Read Our Full Story</span>
            <span className="material-symbols-outlined text-[18px]">menu_book</span>
          </button>
        </div>

        <div className="md:col-span-7 p-5 rounded-xl bg-primary-container text-on-primary flex flex-col justify-between relative overflow-hidden shadow-md">
          <svg
            className="absolute -right-12 -bottom-12 w-48 h-48 opacity-10 pointer-events-none text-on-primary"
            fill="currentColor"
            viewBox="0 0 100 100"
          >
            <path
              d="M10 10 Q 50 20, 90 10 T 10 50 Q 50 60, 90 50 T 10 90 Q 50 95, 90 90"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="50" cy="50" fill="none" r="38" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[20px] text-primary-fixed">
                carpenter
              </span>
              <span className="font-label-sm uppercase tracking-widest text-primary-fixed">
                Bespoke Estimate
              </span>
            </div>
            <h2 className="font-headline-sm text-white font-medium mb-1">
              Planning your interior woodwork?
            </h2>
            <p className="font-body-sm text-on-primary-container mb-4 max-w-lg">
              Calculate instant turnkey carpentry costs for 1-4 BHK apartments or book a site survey across Delhi NCR &amp; Jaipur.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('estimator')}
              className="flex items-center justify-center gap-2 bg-on-primary text-primary px-5 py-3 rounded font-label-md uppercase tracking-wider font-semibold shadow hover:bg-surface-bright transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">calculate</span>
              <span>Launch Price Estimator</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('consult')}
              className="flex items-center justify-center gap-2 bg-primary text-on-primary px-4 py-3 rounded font-label-md uppercase tracking-wider font-medium hover:bg-primary/80 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">event</span>
              <span>Book Site Visit</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
