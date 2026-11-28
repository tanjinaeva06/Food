import { Menu, Play, X } from 'lucide-react';
import { useState } from 'react';

export type NavTab = 'map' | 'districts' | 'storyboard' | 'archive';

interface HeaderProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenReelPlayer: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string }[] = [
  { id: 'map', label: 'Flavour Map' },
  { id: 'districts', label: 'Districts' },
  { id: 'storyboard', label: '5-Act Storyboard' },
  { id: 'archive', label: 'Heritage Archive' },
];

export function Header({ activeTab, onSelectTab, onOpenReelPlayer }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#E2D9CB]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('map')}
          className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#18241E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A84A28]"
        >
          The Flavour Map of Bangladesh
        </button>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A84A28] ${
                  isActive
                    ? 'text-[#A84A28]'
                    : 'text-[#55615A] hover:text-[#18241E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#A84A28]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReelPlayer}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#A84A28] text-[#FAF6F0] hover:bg-[#8A3B1E] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A84A28]"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch Reels</span>
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-[#18241E] hover:bg-[#F3EDE3] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E2D9CB] bg-[#FAF6F0] px-5 py-4 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3A2F] text-[#FAF6F0]'
                    : 'text-[#18241E] hover:bg-[#F3EDE3]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenReelPlayer();
            }}
            className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#A84A28] text-[#FAF6F0] text-sm font-semibold cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch Reels (9:16)</span>
          </button>
        </div>
      )}
    </header>
  );
}
