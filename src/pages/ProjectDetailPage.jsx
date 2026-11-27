import React, { useEffect, useState } from 'react';
import { PROJECTS } from '../data/studioData';

export default function ProjectDetailPage({
  project,
  onSelectProject,
  onBack,
  onCommission,
}) {
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  useEffect(() => {
    setSelectedSwatch(0);
    window.scrollTo(0, 0);
  }, [project.id]);

  const activeMaterial = project.woodSamples[selectedSwatch] || project.woodSamples[0];
  const related = PROJECTS.filter((p) => p.id !== project.id);

  return (
    <div className="flex flex-col w-full pb-28">
      {/* Hero Section with Architectural Scrim */}
      <section className="relative w-full overflow-hidden bg-surface-container-low">
        <div className="relative w-full aspect-[4/3] md:aspect-[16/7] max-h-[460px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-surface-container/25 to-transparent" />
          <div className="absolute top-4 right-4 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-[14px] text-primary">
              verified
            </span>
            <span className="font-label-sm uppercase tracking-wider text-on-surface">
              Archival Project {project.archivalNumber}
            </span>
          </div>
        </div>

        {/* Title & Provenance Block */}
        <div className="px-4 md:px-6 pt-2 pb-6 relative z-10 -mt-10 max-w-4xl mx-auto">
          <div className="bg-surface-container-lowest rounded-xl p-5 shadow-md border border-outline-variant/20">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
              <span className="font-label-sm uppercase tracking-widest text-secondary font-semibold">
                {project.commissionType}
              </span>
            </div>
            <h1 className="font-headline-md md:font-headline-lg text-on-surface leading-tight tracking-tight font-medium">
              {project.title}
            </h1>

            <div className="grid grid-cols-3 gap-2 mt-4 bg-surface-container-low rounded-lg p-3">
              <div className="flex flex-col">
                <span className="font-label-sm uppercase text-outline">Location</span>
                <span className="font-body-sm font-medium text-on-surface">
                  {project.location}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm uppercase text-outline">Provenance</span>
                <span className="font-body-sm font-medium text-on-surface">
                  {project.provenance}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label-sm uppercase text-outline">Completed</span>
                <span className="font-body-sm font-medium text-on-surface">
                  {project.completed}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto w-full px-4 md:px-6 flex flex-col gap-7">
        {/* Stats Bar */}
        <section className="grid grid-cols-3 gap-2.5">
          {project.stats.map((st) => (
            <div key={st.label} className="bg-surface-container rounded-lg p-3.5 text-center">
              <span className={`font-headline-sm ${st.color} block leading-none font-bold`}>
                {st.value}
              </span>
              <span className="font-label-sm uppercase text-on-surface-variant tracking-wider mt-1.5 block">
                {st.label}
              </span>
            </div>
          ))}
        </section>

        {/* Architectural Brief */}
        <section className="bg-surface-container-low rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="material-symbols-outlined text-primary text-[20px]">
              architecture
            </span>
            <h2 className="font-label-lg uppercase tracking-wider text-on-surface font-semibold">
              The Architectural Brief
            </h2>
          </div>
          <p className="font-body-md text-on-surface-variant leading-relaxed">
            {project.brief}
          </p>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {project.highlights.map((hl) => (
              <div
                key={hl.title}
                className="flex items-start gap-3 bg-surface-container rounded-lg p-3.5"
              >
                <span className="material-symbols-outlined icon-filled text-secondary text-[20px] shrink-0 mt-0.5">
                  check_circle
                </span>
                <div className="min-w-0">
                  <span className="font-body-sm font-semibold text-on-surface block">
                    {hl.title}
                  </span>
                  <span className="font-body-sm text-on-surface-variant">{hl.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Materiality & Joinery */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-headline-sm text-on-surface tracking-tight font-medium">
                Materiality &amp; Joinery
              </h2>
              <p className="font-label-sm uppercase tracking-wider text-outline">
                Bespoke Architectural Specifications
              </p>
            </div>
            <span className="material-symbols-outlined text-outline text-[22px]">
              carpenter
            </span>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-3 border border-outline-variant/20">
            {project.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-start gap-3 bg-surface-container-low rounded-lg p-3.5"
              >
                <div
                  className={`w-10 h-10 rounded-md ${spec.bg} flex items-center justify-center shrink-0`}
                >
                  <span className="material-symbols-outlined text-[20px]">{spec.icon}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-label-sm uppercase tracking-wider text-outline block">
                    {spec.label}
                  </span>
                  <h3 className="font-body-md font-semibold text-on-surface">
                    {spec.title}
                  </h3>
                  <p className="font-body-sm text-on-surface-variant mt-0.5">{spec.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Studio Process */}
        <section>
          <div className="mb-4">
            <span className="font-label-sm uppercase tracking-widest text-primary font-semibold block">
              Studio Process
            </span>
            <h2 className="font-headline-sm text-on-surface tracking-tight font-medium">
              From Forest Flitch to Finished Commission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.process.map((step) => (
              <div
                key={step.stage}
                className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col"
              >
                <div className="aspect-[16/9] w-full relative bg-surface-container">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-inverse-surface/85 text-inverse-on-surface backdrop-blur-md px-2.5 py-1 rounded-md font-label-md">
                    {step.stage}
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-headline-sm text-lg text-on-surface mb-1">
                      {step.title}
                    </h3>
                    <p className="font-body-sm text-on-surface-variant leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 text-secondary font-label-sm uppercase tracking-wider font-semibold">
                    <span className="material-symbols-outlined text-[16px]">schedule</span>
                    <span>{step.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonial */}
        <section className="bg-surface-container-high rounded-xl p-6 relative overflow-hidden shadow-sm">
          <span className="material-symbols-outlined absolute -bottom-4 -right-2 text-surface-container-highest text-[110px] select-none pointer-events-none opacity-40">
            format_quote
          </span>
          <div className="relative z-10">
            <div className="flex items-center gap-1 text-primary mb-3">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined icon-filled text-[18px]">
                  star
                </span>
              ))}
            </div>
            <blockquote className="font-serif-display text-xl md:text-2xl text-on-surface italic leading-snug">
              {project.testimonial.quote}
            </blockquote>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center font-headline-sm text-on-secondary-fixed text-sm font-semibold">
                {project.testimonial.initials}
              </div>
              <div>
                <span className="font-body-md font-semibold text-on-surface block">
                  {project.testimonial.author}
                </span>
                <span className="font-label-sm uppercase text-outline">
                  {project.testimonial.meta}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Wood Sample Archive */}
        <section className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/25">
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="font-label-lg uppercase tracking-wider text-on-surface font-semibold">
              Wood Sample Archive
            </h3>
            <span className="font-label-sm text-primary font-medium">
              Batch {project.archivalNumber}
            </span>
          </div>
          <p className="font-body-sm text-on-surface-variant mb-4">
            Tap timber swatches to inspect matching companion materials specified for this commission.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {project.woodSamples.map((mat, idx) => {
              const active = selectedSwatch === idx;
              return (
                <button
                  key={mat.name}
                  type="button"
                  onClick={() => setSelectedSwatch(idx)}
                  className={`text-left bg-surface-container-lowest p-3 rounded-lg shadow-sm transition-all cursor-pointer ${
                    active ? 'ring-2 ring-primary' : 'hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-3.5 h-3.5 rounded-full shrink-0 border border-outline-variant/40"
                      style={{ backgroundColor: mat.swatch }}
                    />
                    <span className="font-body-sm font-semibold text-on-surface truncate">
                      {mat.name}
                    </span>
                  </div>
                  <span className="font-label-sm text-outline block">{mat.part}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 p-3.5 bg-surface-container rounded-lg">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-body-md font-semibold text-primary">
                {activeMaterial.fullTitle}
              </h4>
              <span className="font-label-sm text-secondary font-medium">
                {activeMaterial.stat}
              </span>
            </div>
            <p className="font-body-sm text-on-surface-variant mt-1">
              {activeMaterial.desc}
            </p>
          </div>
        </section>

        {/* Related Studio Works */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="font-headline-sm text-on-surface tracking-tight font-medium">
                Related Studio Works
              </h2>
              <p className="font-label-sm uppercase tracking-wider text-outline">
                Bespoke Millwork Commissions
              </p>
            </div>
            <button
              type="button"
              onClick={onBack}
              className="font-label-sm uppercase tracking-wider text-primary font-semibold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <span>Archive</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>

          <div className="flex overflow-x-auto gap-4 pb-2 no-scrollbar snap-x snap-mandatory">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectProject(rel.id)}
                className="snap-start shrink-0 w-[260px] text-left bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/20 flex flex-col hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="aspect-[4/3] w-full relative bg-surface-container">
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 bg-surface-container-lowest/90 px-2 py-0.5 rounded text-on-surface font-label-sm">
                    {rel.completed}
                  </div>
                </div>
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="font-label-sm uppercase text-secondary font-medium block">
                      {rel.materialLabel}
                    </span>
                    <h3 className="font-headline-sm text-[1.05rem] leading-tight text-on-surface mt-0.5">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="font-body-sm text-on-surface-variant mt-2 block">
                    {rel.location}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Bottom Commission Bar */}
      <div className="fixed bottom-4 inset-x-4 max-w-lg mx-auto z-40">
        <div className="bg-surface-container-lowest/95 backdrop-blur-xl p-2.5 rounded-full shadow-lg border border-outline-variant/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 pl-3">
            <div className="w-8 h-8 rounded-full bg-secondary/15 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[18px]">brush</span>
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm uppercase tracking-wider text-outline">
                Lead Time
              </span>
              <span className="font-body-sm font-semibold text-on-surface">
                {project.leadTime}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onCommission(project)}
            className="bg-primary hover:bg-primary-container text-on-primary px-5 py-3 rounded-full font-label-lg tracking-wider uppercase font-semibold flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <span>Commission Build</span>
            <span className="material-symbols-outlined text-[18px]">north_east</span>
          </button>
        </div>
      </div>
    </div>
  );
}
