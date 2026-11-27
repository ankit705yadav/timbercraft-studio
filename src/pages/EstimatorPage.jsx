import React, { useState } from 'react';
import {
  ESTIMATOR_CONFIGS,
  ESTIMATOR_SCOPES,
  ESTIMATOR_TIERS,
} from '../data/studioData';

function formatINR(val) {
  return '₹' + Math.round(val).toLocaleString('en-IN');
}

export default function EstimatorPage({ initialScope = 'full', onConsultWithEstimate }) {
  const [scopeId, setScopeId] = useState(initialScope);
  const [configId, setConfigId] = useState('2bhk');
  const [tierId, setTierId] = useState('premium');
  const [downloadState, setDownloadState] = useState('idle');

  const scope = ESTIMATOR_SCOPES.find((s) => s.id === scopeId) || ESTIMATOR_SCOPES[0];
  const config = ESTIMATOR_CONFIGS.find((c) => c.id === configId) || ESTIMATOR_CONFIGS[1];
  const tier = ESTIMATOR_TIERS.find((t) => t.id === tierId) || ESTIMATOR_TIERS[1];

  const compound = scope.factor * config.multiplier * tier.factor;
  const totalMin = 480000 * compound;
  const totalMax = 650000 * compound;

  const kitchenShare = 180000 * compound;
  const wardrobeShare = 140000 * compound;
  const livingShare = 160000 * compound;

  const priceRangeText = `${formatINR(totalMin)} - ${formatINR(totalMax)}`;

  function handleDownloadSpec() {
    setDownloadState('preparing');
    const summaryText = [
      'TIMBERCRAFT STUDIO — ITEMISED CARPENTRY ESTIMATE',
      '===================================================',
      `Scope of Work:     ${scope.status}`,
      `Configuration:     ${config.title} (${config.area})`,
      `Timber & Finish:   ${tier.title} (${tier.tag})`,
      `Estimated Range:   ${priceRangeText}`,
      '',
      'COMPONENT VALUATION:',
      `- Modular Kitchen & Acrylic Pantry:      ${formatINR(kitchenShare)}`,
      `- Master Wardrobe & Fluted TV Credenza:  ${formatINR(wardrobeShare)}`,
      `- Living Room Paneling & Mandir Jali:    ${formatINR(livingShare)}`,
      '',
      'Includes: 10-Year Termite & Joinery Warranty, 45-Day Delivery SLA,',
      'taxes & onsite transit across Delhi NCR & Jaipur.',
      'Studio Contact: +91 98765 43210 | Led by Master Carpenter Anup Sharma',
    ].join('\n');

    setTimeout(() => {
      const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `TimberCraft-Estimate-${config.title.replace(/\s+/g, '')}-${tier.id}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadState('done');
      setTimeout(() => setDownloadState('idle'), 2600);
    }, 500);
  }

  return (
    <div className="flex flex-col w-full px-4 md:px-6 pb-10">
      {/* Editorial Intro Section */}
      <header className="flex flex-col pt-5 pb-6">
        <div className="flex items-center gap-1.5 text-secondary mb-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary" />
          <span className="font-label-sm uppercase tracking-widest text-secondary font-semibold">
            Transparent Pricing
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-on-surface tracking-tight mb-2">
          Interior Price Estimator
        </h1>
        <p className="font-body-sm md:font-body-md text-on-surface-variant leading-relaxed max-w-xl">
          Calculate an instant, authentic estimate for your residential or commercial joinery commission. Certified 10-year structural warranty on all timber craftsmanship.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Configurator Controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* 1. Scope of Work */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-baseline">
              <span className="font-label-sm uppercase tracking-wider text-outline">
                01 / Scope of Work
              </span>
              <span className="font-label-sm text-primary font-medium">
                {scope.status}
              </span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {ESTIMATOR_SCOPES.map((item) => {
                const active = scopeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScopeId(item.id)}
                    className={`flex-shrink-0 px-3.5 py-2.5 rounded-lg font-label-md transition-all flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-primary-container text-on-primary shadow-sm'
                        : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Property Configuration */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-baseline">
              <span className="font-label-sm uppercase tracking-wider text-outline">
                02 / Configuration
              </span>
              <span className="font-label-sm text-outline">Floor Footprint</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {ESTIMATOR_CONFIGS.map((item) => {
                const active = configId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setConfigId(item.id)}
                    className={`flex flex-col text-left p-3.5 rounded-lg transition-all relative cursor-pointer ${
                      active
                        ? 'bg-surface-container-lowest shadow-md ring-1 ring-primary/30 text-on-surface'
                        : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    {item.popular && (
                      <div className="absolute -top-1.5 right-3 bg-secondary text-on-secondary px-1.5 py-0.5 rounded font-label-sm text-[9px] uppercase tracking-wider">
                        Popular
                      </div>
                    )}
                    <div className="flex items-center justify-between w-full mb-1">
                      <span className="font-headline-sm font-semibold text-on-surface">
                        {item.title}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          active
                            ? 'icon-filled text-primary'
                            : 'text-outline opacity-40'
                        }`}
                      >
                        {active ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </div>
                    <span
                      className={`font-label-sm ${
                        active ? 'text-primary font-medium' : 'text-outline'
                      }`}
                    >
                      {item.area}
                    </span>
                    <span className="font-body-sm text-[11px] text-on-surface-variant mt-1.5">
                      {item.note}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Timber & Finish Tier */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-baseline">
              <span className="font-label-sm uppercase tracking-wider text-outline">
                03 / Timber &amp; Finish Tier
              </span>
              <span className="font-label-sm text-secondary font-medium">
                Joinery Grade
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {ESTIMATOR_TIERS.map((item) => {
                const active = tierId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTierId(item.id)}
                    className={`text-left p-3.5 rounded-lg transition-all cursor-pointer ${
                      active
                        ? 'bg-surface-container-lowest shadow-md ring-1 ring-primary/30'
                        : 'bg-surface-container-low hover:bg-surface-container'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-headline-sm text-base font-semibold text-on-surface">
                            {item.title}
                          </span>
                          <span
                            className={`font-label-sm text-[9px] px-1.5 py-0.5 rounded ${item.tagClass}`}
                          >
                            {item.tag}
                          </span>
                        </div>
                        <p className="font-body-sm text-[12px] text-on-surface-variant mt-1 leading-snug">
                          {item.desc}
                        </p>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[20px] shrink-0 ml-2 ${
                          active
                            ? 'icon-filled text-primary'
                            : 'text-outline opacity-40'
                        }`}
                      >
                        {active ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Calculation Output Card */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20">
          <div className="flex flex-col rounded-xl bg-surface-container-low shadow-sm p-4 border border-outline-variant/25">
            <div className="flex justify-between items-center pb-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-primary text-[18px]">
                  price_change
                </span>
                <span className="font-label-sm uppercase tracking-wider text-outline font-semibold">
                  Estimated Workshop Cost
                </span>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-label-md text-secondary">
                <span className="material-symbols-outlined text-[14px]">verified</span>
                <span>Guaranteed Ceiling</span>
              </div>
            </div>

            <div className="flex flex-col my-1">
              <span className="font-headline-lg-mobile text-[28px] sm:text-[30px] font-bold tracking-tight text-primary-container">
                {priceRangeText}
              </span>
              <span className="font-label-sm text-[11px] text-outline mt-0.5">
                Taxes &amp; onsite transit included • Zero hidden additions
              </span>
            </div>

            <div className="w-full my-3 rounded-lg overflow-hidden relative shadow-sm aspect-[16/8] bg-surface-container">
              <img
                src="images/estimator-ambience.jpg"
                alt="Curated interior woodwork ambience"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-3 right-3 flex justify-between items-end text-surface">
                <div>
                  <p className="font-label-sm text-[10px] uppercase text-surface-container-high tracking-wider">
                    Curated Ambience
                  </p>
                  <p className="font-headline-sm text-xs font-medium text-surface-bright">
                    {config.title} • {tier.title} Finishes
                  </p>
                </div>
                <span className="font-label-sm text-[10px] bg-surface/20 backdrop-blur-md px-2 py-0.5 rounded text-surface">
                  Sharma Atelier
                </span>
              </div>
            </div>

            {/* Component Valuation */}
            <div className="flex flex-col gap-2 pt-1 pb-3 text-on-surface">
              <span className="font-label-sm uppercase tracking-wider text-outline">
                Component Valuation
              </span>

              <div className="flex justify-between items-center py-1.5 bg-surface-container-lowest/80 px-2.5 rounded">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    skillet
                  </span>
                  <span className="font-body-sm text-[13px] text-on-surface">
                    Modular Kitchen &amp; Acrylic Pantry
                  </span>
                </div>
                <span className="font-label-md font-semibold text-on-surface">
                  {formatINR(kitchenShare)}
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 bg-surface-container-lowest/80 px-2.5 rounded">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    door_sliding
                  </span>
                  <span className="font-body-sm text-[13px] text-on-surface">
                    Master Wardrobe &amp; Fluted TV Credenza
                  </span>
                </div>
                <span className="font-label-md font-semibold text-on-surface">
                  {formatINR(wardrobeShare)}
                </span>
              </div>

              <div className="flex justify-between items-center py-1.5 bg-surface-container-lowest/80 px-2.5 rounded">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px] text-primary">
                    pattern
                  </span>
                  <span className="font-body-sm text-[13px] text-on-surface">
                    Living Room Paneling &amp; Mandir Jali
                  </span>
                </div>
                <span className="font-label-md font-semibold text-on-surface">
                  {formatINR(livingShare)}
                </span>
              </div>
            </div>

            {/* Value Badges */}
            <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-outline-variant/30">
              <div className="flex flex-col items-center text-center p-1.5 rounded bg-surface-container-lowest/70">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  verified_user
                </span>
                <span className="font-label-sm text-[10px] font-semibold text-on-surface mt-0.5">
                  10-Yr Warranty
                </span>
                <span className="font-body-sm text-[9px] text-outline leading-tight">
                  Termite &amp; joint proof
                </span>
              </div>
              <div className="flex flex-col items-center text-center p-1.5 rounded bg-surface-container-lowest/70">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  hourglass_top
                </span>
                <span className="font-label-sm text-[10px] font-semibold text-on-surface mt-0.5">
                  45-Day Delivery
                </span>
                <span className="font-body-sm text-[9px] text-outline leading-tight">
                  Prompt move-in
                </span>
              </div>
              <div className="flex flex-col items-center text-center p-1.5 rounded bg-surface-container-lowest/70">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  lock
                </span>
                <span className="font-label-sm text-[10px] font-semibold text-on-surface mt-0.5">
                  No Escalation
                </span>
                <span className="font-body-sm text-[9px] text-outline leading-tight">
                  Fixed quotation
                </span>
              </div>
            </div>
          </div>

          {/* Conversion Actions */}
          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={handleDownloadSpec}
              className="w-full py-3.5 px-4 rounded-lg bg-primary-container text-on-primary font-label-md tracking-wider uppercase flex items-center justify-center gap-2 shadow-md hover:bg-primary transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">
                {downloadState === 'done'
                  ? 'done'
                  : downloadState === 'preparing'
                  ? 'sync'
                  : 'description'}
              </span>
              <span>
                {downloadState === 'done'
                  ? 'Specification Downloaded!'
                  : downloadState === 'preparing'
                  ? 'Preparing Workshop Spec Sheet...'
                  : 'Download Itemised Spec Estimate'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onConsultWithEstimate({
                  scope: scope.status,
                  config: config.title,
                  tier: tier.title,
                  estimate: priceRangeText,
                })
              }
              className="w-full py-3 px-4 rounded-lg bg-secondary text-on-secondary font-label-md tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm hover:bg-secondary/90 transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">event</span>
              <span>Book Consultation With This Estimate</span>
            </button>

            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Hello TimberCraft Atelier, I configured an estimate for ${config.title} (${tier.title} - ${scope.status}) costing around ${priceRangeText}. I would like to review wood finishes.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-lg bg-surface-container-lowest text-secondary font-label-md tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm border border-outline-variant/30 hover:bg-surface-container transition-all"
            >
              <span className="material-symbols-outlined text-[18px] text-secondary">
                send
              </span>
              <span>Consult Master Carpenter on WhatsApp</span>
            </a>
          </div>

          {/* Benchmark Card */}
          <div className="flex flex-col rounded-lg bg-surface-container p-4 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[20px]">
                carpenter
              </span>
              <span className="font-headline-sm text-base font-semibold text-on-surface">
                The Sharma Woodcraft Benchmark
              </span>
            </div>
            <p className="font-body-sm text-on-surface-variant leading-relaxed">
              Every panel is precision-calibrated in our climate-controlled workshop using seasoned timber and low-VOC adhesive systems. No raw site-dust or irregular joints.
            </p>
            <div className="flex items-center gap-3 pt-1 text-outline">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  handyman
                </span>
                <span className="font-label-sm text-[11px] text-on-surface font-medium">
                  350+ Projects Handled
                </span>
              </div>
              <span className="text-outline-variant">•</span>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  stars
                </span>
                <span className="font-label-sm text-[11px] text-on-surface font-medium">
                  4.9/5 Master Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
