import React from 'react';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'story', label: 'Our Story' },
  { id: 'estimator', label: 'Estimator' },
  { id: 'consult', label: 'Consult' },
];

export default function Header({ activePage, isDetail, onNavigate, onBack }) {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_1px_6px_rgba(31,31,31,0.04)] border-b border-outline-variant/25">
      <div className="max-w-6xl mx-auto h-16 px-4 md:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {isDetail && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-md text-on-surface hover:bg-surface-container-low hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">arrow_back</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
          >
            <img
              src="images/logo.png"
              alt="TimberCraft Studio Logo"
              className="h-7 w-7 rounded-full object-contain shrink-0"
            />
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-headline-sm text-[18px] md:text-[20px] tracking-tight text-on-surface leading-none font-semibold group-hover:text-primary transition-colors">
                {isDetail ? 'Project Detail' : 'TimberCraft'}
              </span>
              <span className="font-label-sm uppercase text-outline tracking-wider mt-0.5">
                {isDetail ? 'TimberCraft Archive' : 'Artisanal Joinery'}
              </span>
            </div>
          </button>
        </div>

        {/* Desktop & Tablet Primary Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const active = !isDetail && activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-md font-label-md uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-surface-container-low text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onNavigate('story')}
            className={`md:hidden px-2.5 py-1.5 rounded text-[11px] font-label-sm uppercase tracking-wider transition-colors cursor-pointer ${
              activePage === 'story' && !isDetail
                ? 'bg-primary-fixed text-on-primary-fixed'
                : 'text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            Story
          </button>
          <button
            type="button"
            onClick={() => onNavigate('consult')}
            className="min-h-[40px] px-3 py-1.5 rounded bg-secondary text-on-secondary flex items-center justify-center gap-1.5 font-label-md tracking-wider uppercase transition-colors hover:bg-secondary/90 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chat_bubble</span>
            <span className="hidden sm:inline text-xs font-semibold">Quote</span>
          </button>
          <a
            href="tel:+919876543210"
            aria-label="Call TimberCraft Studio"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">call</span>
          </a>
        </div>
      </div>
    </header>
  );
}
