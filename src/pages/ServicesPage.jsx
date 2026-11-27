import React, { useState } from 'react';
import { ROADMAP_STEPS, SERVICES } from '../data/studioData';

export default function ServicesPage({ onNavigate, onOpenEstimator }) {
  const [openStep, setOpenStep] = useState(0);
  const [category, setCategory] = useState('residential');

  const filteredServices = SERVICES.filter((s) => s.category === category);

  return (
    <div className="flex flex-col w-full pb-10">
      {/* Top Hero Header Section */}
      <section className="px-4 md:px-6 pt-5 pb-6 flex flex-col gap-2 bg-surface">
        <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
          <span className="font-label-sm uppercase tracking-wider">
            Turnkey Woodwork &amp; Interiors
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight font-medium">
          Bespoke Carpentry &amp; Interior Solutions
        </h1>
        <p className="font-body-md text-on-surface-variant leading-relaxed max-w-2xl">
          Complete residential and commercial woodworking led by Master Carpenter Anup Sharma. 10-year warranty, factory-grade precision, and slow-crafted heritage joinery.
        </p>

        {/* Studio Provenance Callout */}
        <div className="mt-2 p-4 rounded-xl bg-surface-container-low flex items-center justify-between shadow-sm border border-outline-variant/25 max-w-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </div>
            <div className="flex flex-col">
              <span className="font-headline-sm text-xs font-semibold text-on-surface">
                Atelier Guarantee
              </span>
              <span className="font-label-sm uppercase text-outline">
                Sharma Heritage Studio • Est. 1994
              </span>
            </div>
          </div>
          <span className="font-label-md text-primary font-medium tracking-wide">
            GRADE-A TEAK
          </span>
        </div>
      </section>

      {/* Value & Guarantees Bar */}
      <section className="px-4 md:px-6 py-2">
        <div className="grid grid-cols-3 gap-2 py-3.5 px-2 rounded-xl bg-surface-container text-on-surface max-w-2xl">
          <div className="flex flex-col items-center text-center px-1">
            <span className="material-symbols-outlined text-secondary text-[22px]">
              verified_user
            </span>
            <span className="font-headline-sm text-[13px] font-semibold mt-1">10-Year</span>
            <span className="font-label-sm text-[9px] uppercase text-outline tracking-wider leading-none mt-0.5">
              Warranty
            </span>
          </div>
          <div className="flex flex-col items-center text-center px-1">
            <span className="material-symbols-outlined text-primary text-[22px]">timer</span>
            <span className="font-headline-sm text-[13px] font-semibold mt-1">45-Day</span>
            <span className="font-label-sm text-[9px] uppercase text-outline tracking-wider leading-none mt-0.5">
              Delivery
            </span>
          </div>
          <div className="flex flex-col items-center text-center px-1">
            <span className="material-symbols-outlined text-tertiary text-[22px]">
              receipt_long
            </span>
            <span className="font-headline-sm text-[13px] font-semibold mt-1">100% Clear</span>
            <span className="font-label-sm text-[9px] uppercase text-outline tracking-wider leading-none mt-0.5">
              Transparent
            </span>
          </div>
        </div>
      </section>

      {/* Interactive 5-Step Execution Roadmap */}
      <section className="px-4 md:px-6 py-7 flex flex-col gap-4">
        <div className="flex flex-col">
          <span className="font-label-sm uppercase text-outline tracking-wider">
            The Process
          </span>
          <h2 className="font-headline-sm text-on-surface">5-Step Execution Roadmap</h2>
          <p className="font-body-sm text-on-surface-variant">
            From seasoned timber selection to clean room handover.
          </p>
        </div>

        <div className="flex flex-col gap-3 max-w-3xl">
          {ROADMAP_STEPS.map((step, index) => {
            const isOpen = openStep === index;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setOpenStep(isOpen ? -1 : index)}
                className="w-full text-left p-4 rounded-xl bg-surface-container-low border border-outline-variant/20 transition-all duration-200 hover:bg-surface-container cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-full font-label-md flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : 'bg-surface-container-highest text-on-surface'
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="font-headline-sm text-sm font-semibold text-on-surface">
                      {step.title}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-on-surface-variant text-[20px] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  >
                    expand_more
                  </span>
                </div>

                {isOpen && (
                  <div className="mt-2.5 pt-2.5 border-t border-outline-variant/20 text-on-surface-variant font-body-sm flex flex-col gap-1">
                    <p>{step.desc}</p>
                    <span
                      className={`font-label-sm ${step.badgeColor} uppercase font-semibold mt-1`}
                    >
                      {step.badge}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Core Disciplines */}
      <section className="px-4 md:px-6 pt-2 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-col">
            <span className="font-label-sm uppercase text-outline tracking-wider">
              Portfolio Capabilities
            </span>
            <h2 className="font-headline-sm text-on-surface">Core Disciplines</h2>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-surface-container">
            <button
              type="button"
              onClick={() => setCategory('residential')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-headline-sm font-semibold transition-all cursor-pointer ${
                category === 'residential'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Residential
            </button>
            <button
              type="button"
              onClick={() => setCategory('commercial')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-headline-sm font-semibold transition-all cursor-pointer ${
                category === 'commercial'
                  ? 'bg-surface-container-lowest text-on-surface shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Commercial
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((srv) => (
            <article
              key={srv.id}
              className="flex flex-col rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm border border-outline-variant/25"
            >
              <div className="relative w-full h-48 overflow-hidden bg-surface-container">
                <img
                  src={srv.image}
                  alt={srv.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-surface-container-lowest/90 backdrop-blur-md text-on-surface font-label-sm uppercase tracking-wider">
                  {srv.badge}
                </span>
                <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-secondary text-on-secondary font-label-md font-semibold">
                  {srv.price}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-headline-sm text-base text-on-surface font-semibold">
                      {srv.title}
                    </h3>
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                      {srv.icon}
                    </span>
                  </div>
                  <p className="font-body-sm text-on-surface-variant">{srv.desc}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {srv.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-surface-container text-on-surface-variant font-label-sm text-[10px] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 mt-1 border-t border-outline-variant/20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenEstimator(srv.estimatorType)}
                    className="font-label-md uppercase tracking-wider text-primary font-semibold flex items-center gap-1 group cursor-pointer"
                  >
                    <span>Get Estimate</span>
                    <span className="material-symbols-outlined text-[16px] transition-transform group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </button>
                  <span className="font-label-sm text-outline">{srv.leadTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Material Provenance */}
      <section className="px-4 md:px-6 py-4">
        <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-3 border border-outline-variant/25">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">nature</span>
              <span className="font-headline-sm text-xs font-semibold uppercase tracking-wider text-on-surface">
                Material Provenance
              </span>
            </div>
            <span className="font-label-sm text-secondary uppercase font-semibold">
              Kiln-Dried 12% Moisture
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-on-surface">
            <div className="p-3 rounded-lg bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8B5A2B]" />
                <span className="font-label-md font-semibold">Burma Teak</span>
              </div>
              <span className="font-body-sm text-[12px] text-on-surface-variant leading-tight block">
                Natural silica content, weather &amp; termite immune
              </span>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 mb-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#51443a]" />
                <span className="font-label-md font-semibold">Indian Rosewood</span>
              </div>
              <span className="font-body-sm text-[12px] text-on-surface-variant leading-tight block">
                Rich dark grain, heirloom density for jali screens
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Bottom CTA Panel */}
      <section className="px-4 md:px-6 pt-3 pb-4">
        <div className="p-6 rounded-xl bg-surface-container-highest text-on-surface flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-label-sm uppercase tracking-wider text-outline font-semibold">
              Ready to Commission?
            </span>
            <h3 className="font-headline-sm text-on-surface">
              Calculate Project Estimate or Consult Master Anup
            </h3>
            <p className="font-body-sm text-on-surface-variant max-w-xl">
              Receive a detailed scope breakdown within 24 hours. No obligation, 100% architectural transparency.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('estimator')}
              className="flex-1 py-3 px-4 rounded bg-primary text-on-primary font-label-md uppercase tracking-wider font-semibold flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">calculate</span>
              <span>Launch Price Estimator</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('consult')}
              className="flex-1 py-3 px-4 rounded bg-surface-container-lowest text-on-surface font-label-md uppercase tracking-wider font-semibold flex items-center justify-center gap-2 shadow-sm hover:bg-surface transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
              <span>Book Free Design Consultation</span>
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 text-outline font-label-sm text-[11px]">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">shield</span> Certified Wood
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">lock</span> Fixed Quote
            </span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">verified</span> Anup Sharma Sign-off
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
