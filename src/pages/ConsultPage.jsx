import React, { useEffect, useState } from 'react';

const PROJECT_SCOPES = [
  { id: 'Residential Home', sub: '2, 3 & 4+ BHK Complete' },
  { id: 'Modular Kitchen', sub: 'Bespoke Hardwood/Plywood' },
  { id: 'Living & Mandir', sub: 'Hand-carved Jaali Accents' },
  { id: 'Commercial / Retail', sub: 'Offices, Cafes & Boutiques' },
];

const BUDGETS = [
  { val: '₹3L - ₹6L', sub: 'Single Room / Wardrobe' },
  { val: '₹6L - ₹12L', sub: 'Kitchen & Living Core' },
  { val: '₹12L+', sub: 'Full Turnkey Residence' },
];

const TIMELINES = [
  { val: 'Immediate', sub: '< 30 Days' },
  { val: '1 - 3 Months', sub: 'Recommended' },
  { val: 'Planning', sub: 'Advance Booking' },
];

const MEETING_MODES = [
  {
    id: 'site',
    title: 'On-Site Visit (Delhi NCR / Jaipur)',
    desc: 'Our surveyor visits with physical wood planks, veneer books, and digital laser tools.',
  },
  {
    id: 'atelier',
    title: 'Workshop Atelier Visit',
    desc: 'Walk through live Sheesham joinery stations, smell natural teak oils, and touch finishes.',
  },
  {
    id: 'video',
    title: 'Video Call & 3D Review',
    desc: 'Live CAD walkthrough, layout review, and instant ballpark line-item estimate via Google Meet.',
  },
];

export default function ConsultPage({ prefillContext }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [scope, setScope] = useState('Residential Home');
  const [budget, setBudget] = useState('₹6L - ₹12L');
  const [timeline, setTimeline] = useState('1 - 3 Months');
  const [mode, setMode] = useState('site');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillContext?.scope?.includes('Kitchen')) {
      setScope('Modular Kitchen');
    } else if (prefillContext?.scope?.includes('Commercial')) {
      setScope('Commercial / Retail');
    } else if (prefillContext?.scope?.includes('Wardrobes')) {
      setScope('Living & Mandir');
    }
  }, [prefillContext]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone number so our studio manager can reach you.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  }

  return (
    <div className="flex flex-col w-full pb-10">
      {/* Top Editorial Header & Artisan Context */}
      <div className="px-4 md:px-6 pt-5 pb-6 flex flex-col">
        <div className="flex items-center gap-1.5 text-primary mb-1.5">
          <span className="material-symbols-outlined text-[16px]">verified</span>
          <span className="font-label-sm uppercase tracking-widest text-primary">
            Atelier &amp; Site Consultation
          </span>
        </div>
        <h1 className="font-headline-lg-mobile md:font-headline-lg tracking-tight text-on-surface">
          Book a Free Consultation
        </h1>
        <p className="font-body-md text-on-surface-variant mt-2 leading-relaxed max-w-2xl">
          Meet Master Carpenter Anup Sharma and our interior team. Receive custom 3D timber layouts, joinery samples, and clear workshop estimates.
        </p>

        {prefillContext && (
          <div className="mt-4 p-3 rounded-lg bg-secondary-container/70 text-on-secondary-container flex items-center gap-2.5 max-w-2xl">
            <span className="material-symbols-outlined text-[18px]">description</span>
            <span className="font-body-sm">
              Attached reference: <strong>{prefillContext.label}</strong>
              {prefillContext.estimate ? ` (${prefillContext.estimate})` : ''}
            </span>
          </div>
        )}

        {/* Master Artisan Preview Banner */}
        <div className="mt-4 bg-surface-container-low rounded-lg p-3 flex items-center gap-4 shadow-sm max-w-2xl border border-outline-variant/20">
          <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0 bg-surface-container">
            <img
              src="images/gallery/teak-arch-living-room.jpg"
              alt="TimberCraft Studio executed living room millwork"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline-sm text-sm font-semibold text-on-surface truncate">
              Led by Anup Sharma
            </span>
            <span className="font-body-sm text-on-surface-variant">
              32 Years Heritage Woodcraft
            </span>
            <div className="flex items-center gap-1 mt-0.5 text-secondary">
              <span className="material-symbols-outlined text-[14px]">
                calendar_today
              </span>
              <span className="font-label-sm text-secondary font-medium">
                Next Open Slots: Tomorrow
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Form Container */}
      <form
        onSubmit={handleSubmit}
        className="px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
      >
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Step 1: Client & Location */}
          <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 shadow-sm border border-outline-variant/20 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm">
                  1
                </span>
                <span className="font-label-md uppercase tracking-wider text-on-surface">
                  Client &amp; Location
                </span>
              </div>
              <span className="font-label-sm text-outline">CONFIDENTIAL</span>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="client-name"
                  className="font-label-sm uppercase tracking-wider text-on-surface-variant"
                >
                  Full Name *
                </label>
                <input
                  id="client-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vikram Malhotra"
                  className="w-full bg-surface-container-low text-on-surface placeholder:text-outline/70 px-3 py-2.5 rounded font-body-md border border-transparent focus:border-primary focus:outline-none focus:bg-surface-container-lowest transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="client-phone"
                  className="font-label-sm uppercase tracking-wider text-on-surface-variant"
                >
                  Phone Number *
                </label>
                <div className="flex items-center gap-2">
                  <span className="bg-surface-container-low px-3 py-2.5 rounded font-body-md text-on-surface-variant shrink-0">
                    +91
                  </span>
                  <input
                    id="client-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98765 43210"
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline/70 px-3 py-2.5 rounded font-body-md border border-transparent focus:border-primary focus:outline-none focus:bg-surface-container-lowest transition-colors"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="client-city"
                  className="font-label-sm uppercase tracking-wider text-on-surface-variant"
                >
                  City / Site Location
                </label>
                <div className="relative">
                  <input
                    id="client-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Delhi NCR, Jaipur, or Virtual"
                    className="w-full bg-surface-container-low text-on-surface placeholder:text-outline/70 px-3 py-2.5 pr-9 rounded font-body-md border border-transparent focus:border-primary focus:outline-none focus:bg-surface-container-lowest transition-colors"
                  />
                  <span className="material-symbols-outlined absolute right-3 top-3 text-[18px] text-outline pointer-events-none">
                    location_on
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: Project Scope */}
          <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 shadow-sm border border-outline-variant/20 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-1">
              <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm">
                  2
                </span>
                <span className="font-label-md uppercase tracking-wider text-on-surface">
                  Project Scope
                </span>
              </div>
              <span className="font-label-sm text-primary">SELECT SCOPE</span>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                Project Category
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_SCOPES.map((item) => {
                  const active = scope === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id)}
                      className={`py-3 px-3 text-left rounded transition-all cursor-pointer ${
                        active
                          ? 'bg-primary-container text-on-primary shadow-sm'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span className="block font-headline-sm text-xs font-semibold">
                        {item.id}
                      </span>
                      <span className="block font-label-sm text-[10px] opacity-80 mt-0.5">
                        {item.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <div className="flex justify-between items-baseline">
                <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                  Estimated Budget
                </span>
                <span className="font-label-sm text-secondary font-medium">
                  {budget}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {BUDGETS.map((b) => {
                  const active = budget === b.val;
                  return (
                    <button
                      key={b.val}
                      type="button"
                      onClick={() => setBudget(b.val)}
                      className={`py-2.5 px-2 text-center rounded transition-all cursor-pointer ${
                        active
                          ? 'bg-secondary text-on-secondary shadow-sm'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span className="block font-label-md text-xs">{b.val}</span>
                      <span className="block font-label-sm text-[9px] opacity-80 mt-0.5">
                        {b.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                Expected Timeline
              </span>
              <div className="flex gap-2">
                {TIMELINES.map((t) => {
                  const active = timeline === t.val;
                  return (
                    <button
                      key={t.val}
                      type="button"
                      onClick={() => setTimeline(t.val)}
                      className={`flex-1 py-2 px-2 text-center rounded transition-colors cursor-pointer ${
                        active
                          ? 'bg-on-surface text-surface'
                          : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span className="font-label-sm text-[11px] block">{t.val}</span>
                      <span className="font-label-sm text-[9px] opacity-75 block">
                        {t.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step 3: Preferred Meeting Mode */}
          <section className="bg-surface-container-lowest rounded-lg p-4 md:p-5 shadow-sm border border-outline-variant/20 flex flex-col gap-3">
            <div className="flex items-center gap-2 pb-1">
              <span className="w-5 h-5 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-label-sm">
                3
              </span>
              <span className="font-label-md uppercase tracking-wider text-on-surface">
                Preferred Meeting Mode
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {MEETING_MODES.map((m) => {
                const active = mode === m.id;
                return (
                  <label
                    key={m.id}
                    className={`flex items-start gap-3 p-3 rounded cursor-pointer transition-colors ${
                      active
                        ? 'bg-primary-fixed/40 ring-1 ring-primary/30'
                        : 'bg-surface-container-low hover:bg-surface-container'
                    }`}
                  >
                    <input
                      type="radio"
                      name="meeting-mode"
                      value={m.id}
                      checked={active}
                      onChange={() => setMode(m.id)}
                      className="mt-1 accent-primary shrink-0"
                    />
                    <div className="flex flex-col">
                      <span className="font-headline-sm text-xs font-semibold text-on-surface">
                        {m.title}
                      </span>
                      <span className="font-body-sm text-on-surface-variant">
                        {m.desc}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Actions, Guarantees & Testimonial */}
        <div className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-20">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-error-container text-on-error-container font-body-sm">
              {errorMsg}
            </div>
          )}

          {submitted && (
            <div className="p-4 rounded-xl bg-inverse-surface text-inverse-on-surface shadow-lg flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary-fixed text-[24px] shrink-0 mt-0.5">
                task_alt
              </span>
              <div className="flex flex-col flex-1">
                <span className="font-headline-sm text-sm font-semibold">
                  Consultation Request Recorded
                </span>
                <span className="font-body-sm text-inverse-on-surface/85 mt-1">
                  Thank you, {name}. Anup Sharma&apos;s studio manager will call +91 {phone} within 2 hours to confirm your {scope} ({budget}) slot.
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                aria-label="Dismiss confirmation"
                className="text-inverse-on-surface/60 hover:text-inverse-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
          )}

          <div className="flex flex-col gap-2.5">
            <button
              type="submit"
              className={`w-full py-3.5 px-4 rounded flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                submitted
                  ? 'bg-secondary text-on-secondary'
                  : 'bg-primary-container text-on-primary hover:bg-primary'
              }`}
            >
              <span className="font-label-md uppercase tracking-wider font-semibold">
                {submitted ? 'Slot Confirmed' : 'Schedule Free Consultation'}
              </span>
              <span className="material-symbols-outlined text-[18px]">
                {submitted ? 'check_circle' : 'east'}
              </span>
            </button>

            <a
              href={`https://wa.me/919876543210?text=${encodeURIComponent(
                `Hi TimberCraft Studio, I would like to schedule a ${scope} consultation (${budget}, ${timeline}).`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-secondary-container text-on-secondary-container rounded flex items-center justify-center gap-2 transition-colors hover:bg-secondary-fixed"
            >
              <span className="material-symbols-outlined text-[18px]">chat</span>
              <span className="font-label-md uppercase tracking-wider font-semibold">
                Chat Directly on WhatsApp
              </span>
            </a>

            <span className="text-center font-label-sm text-[11px] text-outline">
              Response time: Usually within 15 minutes during studio hours
            </span>
          </div>

          {/* Studio Standard Guarantees */}
          <section className="pt-2 flex flex-col gap-2.5">
            <span className="font-label-sm uppercase tracking-wider text-outline text-center block">
              Studio Standard Guarantees
            </span>
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-surface-container-low rounded p-3 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-secondary text-[22px] mb-1">
                  draw
                </span>
                <span className="font-headline-sm text-[11px] font-semibold text-on-surface leading-tight">
                  Free 2D/3D
                </span>
                <span className="font-label-sm text-[9px] text-on-surface-variant mt-0.5">
                  Layout Included
                </span>
              </div>
              <div className="bg-surface-container-low rounded p-3 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-primary text-[22px] mb-1">
                  workspace_premium
                </span>
                <span className="font-headline-sm text-[11px] font-semibold text-on-surface leading-tight">
                  10-Year
                </span>
                <span className="font-label-sm text-[9px] text-on-surface-variant mt-0.5">
                  Wood Integrity
                </span>
              </div>
              <div className="bg-surface-container-low rounded p-3 flex flex-col items-center text-center">
                <span className="material-symbols-outlined text-tertiary text-[22px] mb-1">
                  price_check
                </span>
                <span className="font-headline-sm text-[11px] font-semibold text-on-surface leading-tight">
                  Zero Obligation
                </span>
                <span className="font-label-sm text-[9px] text-on-surface-variant mt-0.5">
                  Clear Pricing
                </span>
              </div>
            </div>
          </section>

          {/* Artisanal Proof Snippet */}
          <div className="bg-surface-container-low rounded-lg overflow-hidden flex flex-col shadow-sm border border-outline-variant/20">
            <div className="w-full h-44 bg-surface-container relative">
              <img
                src="images/gallery/crockery-arch-kitchen.jpg"
                alt="Completed crockery showcase and modular kitchen woodwork"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 bg-on-surface/80 text-surface px-2 py-0.5 rounded backdrop-blur-sm">
                <span className="font-label-sm text-[9px] uppercase tracking-wider">
                  Recent Project • DLF Phase 5, Gurugram
                </span>
              </div>
            </div>
            <div className="p-3.5 flex flex-col gap-1">
              <div className="flex items-center gap-0.5 text-primary">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined icon-filled text-[14px]">
                    star
                  </span>
                ))}
              </div>
              <p className="font-body-sm text-on-surface italic">
                &ldquo;Master Sharma&rsquo;s teak partition transformed our living area. The tenon joints fit like watchmaking and the oil finish has a rich, calm glow.&rdquo;
              </p>
              <span className="font-label-sm text-outline mt-1 font-medium">
                — Radhika &amp; Kunal Sen, 4-BHK Renovation
              </span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
