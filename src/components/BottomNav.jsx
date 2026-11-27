import React from 'react';

const TABS = [
  { id: 'work', label: 'Work', icon: 'carpenter' },
  { id: 'services', label: 'Services', icon: 'architecture' },
  { id: 'estimator', label: 'Estimator', icon: 'calculate' },
  { id: 'consult', label: 'Consult', icon: 'forum' },
];

export default function BottomNav({ activePage, onNavigate }) {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-surface/92 backdrop-blur-xl shadow-[0_-2px_12px_rgba(31,31,31,0.06)] border-t border-outline-variant/25"
    >
      <div className="flex justify-around items-center h-16 px-1">
        {TABS.map((tab) => {
          const active = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-w-[44px] min-h-[44px] flex-1 py-1 transition-colors cursor-pointer ${
                active
                  ? 'text-primary font-semibold'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  active ? 'icon-filled' : ''
                }`}
              >
                {tab.icon}
              </span>
              <span className="font-headline-sm text-[11px] leading-tight tracking-tight mt-0.5">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
