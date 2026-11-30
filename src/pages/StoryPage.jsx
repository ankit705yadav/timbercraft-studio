import React, { useState } from 'react';
import { MILESTONES } from '../data/studioData';

export default function StoryPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visitFocus, setVisitFocus] = useState('Custom Furniture');
  const [visitorName, setVisitorName] = useState('');
  const [reserved, setReserved] = useState(false);
  const [nameError, setNameError] = useState(false);

  const milestone = MILESTONES[selectedIdx];

  function handleWalkSubmit(e) {
    e.preventDefault();
    if (!visitorName.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    setReserved(true);
  }

  return (
    <div className="flex flex-col w-full pb-10">
      {/* Hero Section */}
      <section className="px-4 md:px-6 pt-6 pb-8 bg-surface">
        <div className="flex flex-col gap-1.5 mb-5">
          <h1 className="font-serif-display text-[32px] md:text-[44px] leading-tight text-on-surface tracking-tight font-normal">
            Rooted in Indian Timber,{' '}
            <span className="italic text-primary block sm:inline">
              Shaped by Generational Craft
            </span>
          </h1>
          <p className="font-body-md text-on-surface-variant max-w-xl mt-1">
            Bespoke architectural joinery crafted by hands that honor the living memory of native forest woods.
          </p>
        </div>

        {/* Atelier Quick Stats Banner */}
        <div className="grid grid-cols-3 gap-2 bg-surface-container p-4 rounded-xl shadow-sm max-w-2xl">
          <div className="flex flex-col items-center text-center">
            <span className="font-headline-sm text-primary font-bold">12+</span>
            <span className="font-label-sm text-on-surface-variant uppercase mt-1">
              Years Carving
            </span>
          </div>
          <div className="flex flex-col items-center text-center bg-surface-container-high/70 rounded-lg py-1 px-1">
            <span className="font-headline-sm text-secondary font-bold">100%</span>
            <span className="font-label-sm text-on-surface-variant uppercase mt-1">
              FSC Hardwood
            </span>
          </div>
          <div className="flex flex-col items-center text-center">
            <span className="font-headline-sm text-primary font-bold">0%</span>
            <span className="font-label-sm text-on-surface-variant uppercase mt-1">
              VOC Finishes
            </span>
          </div>
        </div>
      </section>

      {/* Founder & Artisan Narrative */}
      <section className="px-4 md:px-6 py-8 bg-surface-container-low rounded-none md:rounded-xl md:mx-6 flex flex-col md:flex-row gap-6 items-center">
        <div className="relative w-full md:w-1/2 aspect-[4/3] md:aspect-square rounded-xl overflow-hidden shadow-md">
          <img
            src="images/gallery/led-timber-staircase.jpg"
            alt="Solid timber staircase and architectural millwork by TimberCraft Studio"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-3 left-3 right-3 bg-surface/90 backdrop-blur-md p-3 rounded-lg flex items-center justify-between shadow-sm">
            <div className="flex flex-col">
              <span className="font-label-md text-on-surface font-semibold">Anup Sharma</span>
              <span className="font-label-sm text-on-surface-variant">
                Founder &amp; Master Artisan
              </span>
            </div>
            <span className="material-symbols-outlined icon-filled text-primary text-[24px]">
              handyman
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:w-1/2">
          <span className="font-label-md text-secondary uppercase tracking-widest">
            Master Carpenter
          </span>
          <h2 className="font-headline-md text-on-surface">
            Anup Sharma &amp; The Living Workshop
          </h2>
          <p className="text-on-surface-variant font-body-md leading-relaxed">
            Trained in traditional Indian timber joinery, Tarkashi brass inlay, and Rajasthani jali carving, Anup Sharma has spent over a decade mastering heritage woodwork. Today, he blends ancient craftsmanship with contemporary architectural sensibilities across Delhi NCR and Jaipur.
          </p>
          <p className="text-on-surface-variant font-body-sm leading-relaxed">
            Every plank is acclimated to regional monsoon humidity cycles before a single chisel touches the grain, ensuring heirloom durability across generations.
          </p>
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <img
              src="images/gallery/wardrobe-internal-drawers.jpg"
              alt="Internal wardrobe joinery"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
            />
            <img
              src="images/gallery/cream-l-kitchen-install.jpg"
              alt="Modular kitchen installation"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
            />
            <img
              src="images/gallery/fluted-bedroom-ceiling.jpg"
              alt="Fluted bedroom wall and ceiling joinery"
              className="aspect-[4/3] w-full rounded-lg object-cover shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Guiding Pillars */}
      <section className="px-4 md:px-6 py-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <span className="font-label-md text-secondary uppercase tracking-widest">
            Our Guiding Pillars
          </span>
          <h2 className="font-headline-md text-on-surface">The Craft Ethos</h2>
          <p className="font-body-sm text-on-surface-variant">
            Three non-negotiable standards woven into every millimeter of cut timber.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-low p-4 rounded-xl shadow-sm flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">forest</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-base text-on-surface">
                Indigenous Hardwoods
              </h3>
              <p className="font-body-sm text-on-surface-variant">
                FSC-certified Nilgiri Teak, Sheesham, and reclaimed Sal seasoned naturally.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl shadow-sm flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">handyman</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-base text-on-surface">
                Tarkashi &amp; Jali Detailing
              </h3>
              <p className="font-body-sm text-on-surface-variant">
                Hand-chiseled brass inlay and fretwork with mortise-and-tenon joints.
              </p>
            </div>
          </div>

          <div className="bg-surface-container-low p-4 rounded-xl shadow-sm flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">spa</span>
            </div>
            <div className="flex flex-col">
              <h3 className="font-headline-sm text-base text-on-surface">
                Natural Herbal &amp; Oil Finishes
              </h3>
              <p className="font-body-sm text-on-surface-variant">
                Hand-rubbed organic linseed and beeswax finishes with zero toxicity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Workshop Timeline */}
      <section className="px-4 md:px-6 py-8 bg-surface-container-low md:mx-6 md:rounded-xl flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="font-label-md text-secondary uppercase tracking-widest">
            Chronicle
          </span>
          <h2 className="font-headline-md text-on-surface">TimberCraft Milestones</h2>
          <p className="font-body-sm text-on-surface-variant">
            Tap each milestone to inspect historical workshop logs.
          </p>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          {MILESTONES.map((m, idx) => {
            const active = selectedIdx === idx;
            return (
              <button
                key={m.year}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`px-4 py-2 rounded-lg font-label-md transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">{m.icon}</span>
                <span>{m.year}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-surface p-5 rounded-xl shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-headline-md text-primary font-bold">{milestone.year}</span>
            <span className="px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container font-label-sm uppercase">
              {milestone.badge}
            </span>
          </div>
          <h3 className="font-headline-sm text-on-surface">{milestone.title}</h3>
          <p className="font-body-md text-on-surface-variant">{milestone.desc}</p>
          <div className="flex items-center gap-3 pt-2 text-outline font-label-sm uppercase">
            <span>{milestone.loc}</span>
            <span>•</span>
            <span>{milestone.metric}</span>
          </div>
        </div>
      </section>

      {/* Workshop Walkthrough Module */}
      <section className="px-4 md:px-6 py-8">
        <div className="bg-secondary text-on-secondary rounded-xl p-6 shadow-md flex flex-col md:flex-row gap-6 relative overflow-hidden">
          <div className="flex flex-col gap-2 md:w-1/2 relative z-10 justify-center">
            <div className="inline-flex items-center gap-1.5 text-secondary-fixed">
              <span className="material-symbols-outlined text-[20px]">door_front</span>
              <span className="font-label-sm uppercase tracking-wider">
                Studio Visits &amp; Consultations
              </span>
            </div>
            <h2 className="font-headline-md text-on-secondary">
              Experience the Woodcraft in Person
            </h2>
            <p className="font-body-md text-secondary-fixed-dim">
              Visit our New Delhi or Jaipur atelier to touch raw timber specimens and discuss your project with Anup Sharma.
            </p>
          </div>

          <form
            onSubmit={handleWalkSubmit}
            className="bg-surface text-on-surface rounded-xl p-4 shadow-md flex flex-col gap-3 relative z-10 md:w-1/2"
          >
            <span className="font-label-md uppercase tracking-wider text-secondary">
              Request an Atelier Walkthrough
            </span>
            <div className="flex flex-col gap-1">
              <span className="font-label-sm uppercase text-outline">
                Preferred Focus
              </span>
              <div className="grid grid-cols-2 gap-2">
                {['Custom Furniture', 'Architectural Millwork'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setVisitFocus(opt)}
                    className={`py-2 px-2 rounded-lg font-label-sm text-center transition-all cursor-pointer ${
                      visitFocus === opt
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label
                htmlFor="visitor-name"
                className="font-label-sm uppercase text-outline"
              >
                Your Name or Firm
              </label>
              <input
                id="visitor-name"
                type="text"
                value={visitorName}
                onChange={(e) => {
                  setVisitorName(e.target.value);
                  setNameError(false);
                }}
                placeholder="e.g., Studio Vistara / Vikram"
                className={`w-full px-3 py-2 rounded-lg text-on-surface font-body-sm focus:outline-none border transition-colors ${
                  nameError
                    ? 'bg-error-container/40 border-error'
                    : 'bg-surface-container-low border-outline-variant/40 focus:border-primary'
                }`}
              />
            </div>

            <button
              type="submit"
              className={`w-full mt-1 py-3 px-4 rounded-lg font-label-md uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer ${
                reserved
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-primary text-on-primary hover:bg-primary-container'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {reserved ? 'check_circle' : 'calendar_month'}
              </span>
              <span>
                {reserved ? 'Walkthrough Reserved' : 'Schedule Workshop Walk'}
              </span>
            </button>

            {reserved && (
              <p className="text-center font-label-sm text-secondary pt-1">
                Confirmed for {visitorName} ({visitFocus}). Thursday &amp; Friday atelier slots are open—our studio coordinator will call shortly.
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Provenance Footer Pledge */}
      <section className="px-4 md:px-6 py-8 bg-surface-container-high md:mx-6 md:rounded-xl flex flex-col items-center text-center gap-1.5">
        <span className="material-symbols-outlined text-[32px] text-primary">eco</span>
        <span className="font-headline-sm text-on-surface">Every Cut Holds a Covenant</span>
        <p className="font-body-sm text-on-surface-variant max-w-md">
          For every board-foot shaped in our workshop, five native seedlings are funded through regional timber restoration initiatives.
        </p>
        <div className="flex items-center gap-2 mt-2 text-secondary font-label-sm font-semibold uppercase tracking-widest">
          <span>TimberCraft Studio Registry</span>
          <span>•</span>
          <span>No. 0824</span>
        </div>
      </section>
    </div>
  );
}
