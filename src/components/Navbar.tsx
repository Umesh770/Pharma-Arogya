import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppRoute } from '../types/pharmacy';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (path: string) => void;
}

const NAV_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'Medicines', route: '/medicines' },
  { label: 'About', route: '/about' },
  { label: 'Compliance', route: '/compliance' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE7E3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex shrink-0 items-center gap-2.5 text-[17px] font-semibold tracking-tight text-[#0F1D19] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C43]"
        >
          <BrandMark className="h-6 w-6 shrink-0" />
          <span>Aarogya Pharmacy</span>
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F5C43] ${
                  isActive
                    ? 'border-[#0F5C43] text-[#0F5C43]'
                    : 'border-transparent text-[#516660] hover:border-[#C5D4CE] hover:text-[#0F1D19]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="/admin-preview"
            onClick={(e) => handleLinkClick(e, '/admin-preview')}
            className="hidden shrink-0 whitespace-nowrap rounded-md bg-[#0F5C43] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#0B4633] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43] md:inline-flex"
          >
            Admin Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#DDE7E3] text-[#0F1D19] transition-colors hover:bg-[#F7FAF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5C43] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DDE7E3] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF5F2]">
            {NAV_LINKS.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => handleLinkClick(e, item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between text-sm font-medium ${
                    isActive ? 'text-[#0F5C43]' : 'text-[#2C3F39]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="text-xs font-normal text-[#516660]">Current</span>}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 pt-2">
            <a
              href="/admin-preview"
              onClick={(e) => handleLinkClick(e, '/admin-preview')}
              className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F5C43] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4633]"
            >
              Open Admin Demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
