import React, { useState } from 'react';
import { BookmarkCheck, ChevronDown, Menu, X } from 'lucide-react';
import { TabId } from '../../types';
import { AcadzaLogo } from '../shared/AcadzaLogo';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onOpenDostDrawer: () => void;
  onOpenRevisionDrawer: () => void;
  onOpenGoldModal: () => void;
  revisionCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenDostDrawer,
  onOpenRevisionDrawer,
  onOpenGoldModal,
  revisionCount,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleTabClick = (tab: TabId) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFBEE] border-b border-[#E6EBF1]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleTabClick('daily-mission');
          }}
          className="shrink-0 focus-visible:rounded-lg"
          aria-label="Acadza DOST 2.0 Home"
        >
          <AcadzaLogo />
        </a>

        {/* Center: Primary Tabs + Acadza DOST secondary drawer trigger */}
        <nav
          aria-label="Primary modules"
          className="hidden lg:flex items-center gap-7 h-full"
        >
          <button
            type="button"
            onClick={() => handleTabClick('daily-mission')}
            aria-current={activeTab === 'daily-mission' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center px-1 text-[15px] font-bold whitespace-nowrap transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1671B] focus-visible:ring-inset ${
              activeTab === 'daily-mission'
                ? 'text-[#1148F5]'
                : 'text-[#121212] hover:text-[#E1671B]'
            }`}
          >
            Daily Mission
            {activeTab === 'daily-mission' ? (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1148F5]"
              />
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => handleTabClick('picking-power')}
            aria-current={activeTab === 'picking-power' ? 'page' : undefined}
            className={`relative h-full inline-flex items-center px-1 text-[15px] font-bold whitespace-nowrap transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1671B] focus-visible:ring-inset ${
              activeTab === 'picking-power'
                ? 'text-[#1148F5]'
                : 'text-[#121212] hover:text-[#E1671B]'
            }`}
          >
            Picking Power Heatmap
            {activeTab === 'picking-power' ? (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#1148F5]"
              />
            ) : null}
          </button>

          <button
            type="button"
            onClick={onOpenDostDrawer}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[15px] font-bold text-[#121212] hover:text-[#E1671B] hover:bg-[#FDEBDD]/60 whitespace-nowrap transition-colors focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1671B]"
          >
            Acadza DOST
            <ChevronDown className="w-4 h-4 text-[#5B6472]" aria-hidden="true" />
          </button>
        </nav>

        {/* Right: Revision-queue badge, Login (inert orange outline), Free Trial (primary blue) */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenRevisionDrawer}
            aria-label={`Open Revision DOST Queue (${revisionCount} items)`}
            className={`inline-flex items-center gap-2 h-10 px-3 rounded-lg border text-sm font-semibold whitespace-nowrap transition-colors ${
              revisionCount > 0
                ? 'bg-[#FDEBDD] border-[#E1671B]/40 text-[#121212] hover:border-[#E1671B]'
                : 'bg-white border-[#E6EBF1] text-[#5B6472] hover:border-[#E1671B]/50 hover:text-[#121212]'
            }`}
          >
            <BookmarkCheck
              className={`w-4 h-4 ${revisionCount > 0 ? 'text-[#E1671B]' : 'text-[#5B6472]'}`}
              aria-hidden="true"
            />
            <span>Revision Queue</span>
            <span
              className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded-full ${
                revisionCount > 0
                  ? 'bg-[#E1671B] text-white'
                  : 'bg-[#F1F5F9] text-[#5B6472]'
              }`}
            >
              {revisionCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {}}
            aria-label="Login (demo mode)"
            title="Demo preview — Login is inert"
            className="h-10 px-4 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] hover:bg-[#FDEBDD] font-semibold text-sm whitespace-nowrap transition-colors"
          >
            Login
          </button>

          <button
            type="button"
            onClick={onOpenGoldModal}
            className="h-10 px-5 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-sm whitespace-nowrap transition-colors"
          >
            Free Trial
          </button>
        </div>

        {/* Mobile quick controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenRevisionDrawer}
            aria-label={`Open Revision DOST Queue (${revisionCount} items)`}
            className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-[#E6EBF1] bg-white text-xs font-bold text-[#121212]"
          >
            <BookmarkCheck className="w-4 h-4 text-[#E1671B]" aria-hidden="true" />
            <span className="font-mono">{revisionCount}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6EBF1] bg-white text-[#121212]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile collapsible sheet */}
      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#E6EBF1] bg-[#FFFBEE] px-4 py-4 space-y-3">
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => handleTabClick('daily-mission')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-bold text-sm focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1671B] ${
                activeTab === 'daily-mission'
                  ? 'bg-white text-[#1148F5] border border-[#1148F5]/30'
                  : 'text-[#121212] hover:bg-white'
              }`}
            >
              Daily Mission
            </button>
            <button
              type="button"
              onClick={() => handleTabClick('picking-power')}
              className={`w-full text-left px-3 py-2.5 rounded-lg font-bold text-sm focus:outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E1671B] ${
                activeTab === 'picking-power'
                  ? 'bg-white text-[#1148F5] border border-[#1148F5]/30'
                  : 'text-[#121212] hover:bg-white'
              }`}
            >
              Picking Power Heatmap
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDostDrawer();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-sm text-[#121212] hover:bg-white flex items-center justify-between"
            >
              <span>Acadza DOST (All 7 Tools)</span>
              <ChevronDown className="w-4 h-4 text-[#5B6472]" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenRevisionDrawer();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg font-bold text-sm text-[#121212] hover:bg-white flex items-center justify-between"
            >
              <span>Revision DOST Queue</span>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-[#FDEBDD] text-[#E1671B]">
                {revisionCount}
              </span>
            </button>
          </div>
          <div className="pt-2 border-t border-[#E6EBF1] grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {}}
              aria-label="Login (demo mode)"
              className="h-10 rounded-lg border border-[#E1671B] bg-white text-[#E1671B] font-semibold text-sm"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenGoldModal();
              }}
              className="h-10 rounded-lg bg-[#1148F5] hover:bg-[#0B38C4] text-white font-semibold text-sm"
            >
              Free Trial
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
};
