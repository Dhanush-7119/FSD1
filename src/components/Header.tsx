import React, { useState } from 'react';
import { AppView, RoleTier } from '../types/dex';

interface HeaderProps {
  currentView: AppView;
  onNavigateView: (view: AppView) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onEnterWorkspace: () => void;
  onOpenDemo: () => void;
  onOpenSignIn: () => void;
  activeUser: { name: string; role: RoleTier } | null;
}

const SECTION_LINKS: { id: string; label: string; pageView?: AppView }[] = [
  { id: 'modules', label: 'Modules', pageView: 'modules-page' },
  { id: 'sales-path', label: 'Sales Path', pageView: 'sales-path-page' },
  { id: 'intelligence', label: 'Lead Scoring' },
  { id: 'governance', label: 'Governance', pageView: 'governance-page' },
  { id: 'plans', label: 'Pricing', pageView: 'pricing-page' },
];

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigateView,
  onNavigateHomeSection,
  onEnterWorkspace,
  onOpenDemo,
  onOpenSignIn,
  activeUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: { id: string; pageView?: AppView }) => {
    setMobileMenuOpen(false);
    if (currentView !== 'home' && item.pageView) {
      onNavigateView(item.pageView);
    } else {
      onNavigateHomeSection(item.id);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface colakin-hero-glow border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between gap-gutter-md lg:gap-gutter-lg">
        {/* Colakin Brand Logo + Wordmark Left */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onNavigateHomeSection('top');
          }}
          className="inline-flex items-center gap-2.5 shrink-0 cursor-pointer rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          aria-label="Colakin Home"
        >
          <img
            src="/colakin-logo.png"
            alt="Colakin"
            className="h-8 w-auto object-contain"
          />
          <span className="font-headline text-headline-sm text-light-primary">Colakin</span>
        </button>

        {/* Center 5 Floating Pill Nav Links (Exact Colakin Signature) */}
        <nav
          className="hidden lg:flex items-center gap-gutter-sm"
          aria-label="Primary navigation"
        >
          {SECTION_LINKS.map((item) => {
            const isActivePage = item.pageView && currentView === item.pageView;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`px-4 py-2 rounded-full border shadow-sm font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap ${
                  isActivePage
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: DeX Badge + Live CRM Mockup Trigger + Request a Demo CTA */}
        <div className="flex items-center gap-2 sm:gap-gutter-md shrink-0">
          <button
            type="button"
            onClick={() => {
              if (currentView === 'workspace') {
                onNavigateHomeSection('top');
              } else {
                onEnterWorkspace();
              }
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary font-headline text-headline-sm text-light-primary transition-colors cursor-pointer"
            title={
              currentView === 'workspace'
                ? 'Back to Colakin DeX Website'
                : 'Open Interactive DeX CRM Mockup'
            }
          >
            <img src="/dex-logo.svg" alt="DeX" className="h-6 w-auto" />
            <span className="text-[17px] font-bold">DeX</span>
            <span className="ml-1 text-[11px] font-label font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full bg-blue-soft text-light-primary">
              {currentView === 'workspace' ? 'Exit CRM' : 'Live CRM'}
            </span>
          </button>

          {activeUser && (
            <button
              type="button"
              onClick={onOpenSignIn}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-xs font-label font-semibold text-light-on-surface hover:border-light-primary cursor-pointer"
              title="Switch RBAC Persona"
            >
              <span className="material-symbols-outlined text-[16px] text-light-primary">
                verified_user
              </span>
              <span>{activeUser.role}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center gap-gutter-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-md bg-light-primary text-light-on-primary shadow-sm hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-lg">Request a Demo</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-4 shadow-lg">
          <div className="flex flex-col gap-2">
            {SECTION_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item)}
                className="text-left px-4 py-2.5 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateView('about-page');
              }}
              className="text-left px-4 py-2.5 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low hover:text-light-primary cursor-pointer"
            >
              About Colakin
            </button>
            <div className="pt-2 mt-1 border-t border-light-outline-variant flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnterWorkspace();
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-light-primary bg-blue-soft text-light-primary font-label text-label-lg cursor-pointer"
              >
                <img src="/dex-logo.svg" alt="" className="h-5 w-auto" />
                <span>Open Live CRM</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface text-light-on-surface font-label text-label-lg cursor-pointer"
              >
                Roles
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
