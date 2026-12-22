import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_LINKS } from '../data/content';

interface NavbarProps {
  onJumpTo?: (href: string) => void;
}

export function Navbar({ onJumpTo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 140 && y > lastY + 4 && !menuOpen) {
        setHidden(true);
      } else if (y < lastY - 4 || y <= 80) {
        setHidden(false);
      }
      lastY = y;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && onJumpTo) {
      e.preventDefault();
      setMenuOpen(false);
      onJumpTo(href);
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled
            ? 'bg-[#0E110F]/88 backdrop-blur-md border-b border-[#F1EFE8]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="grid-container flex h-[72px] items-center justify-between gap-8">
          {/* Zone 1: single text wordmark */}
          <a
            href="#hero"
            onClick={(e) => handleLinkClick(e, '#hero')}
            className="archivo-hover-grow whitespace-nowrap shrink-0 text-[1.125rem] tracking-[-0.02em] text-[#F1EFE8]"
          >
            Alex Hormozi
          </a>

          {/* Zone 2: 5 concise nav links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[0.9rem] font-medium text-[#F1EFE8]/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative whitespace-nowrap shrink-0 py-2 hover:text-[#F1EFE8] transition-colors after:absolute after:bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#34D058] after:transition-[width] after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_LINKS.roadmap}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green hidden sm:inline-flex min-h-[44px] px-5 py-2.5 text-[0.875rem]"
            >
              Get your roadmap
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-overlay"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-full border border-[#F1EFE8]/25 text-[#F1EFE8] transition-colors hover:border-[#F1EFE8]"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen board overlay */}
      <div
        id="mobile-nav-overlay"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[45] flex flex-col justify-between bg-[#0E110F] px-6 pb-10 pt-24 transition-all duration-300 lg:hidden ${
          menuOpen
            ? 'pointer-events-auto opacity-100 visible'
            : 'pointer-events-none opacity-0 invisible'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-3">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-display-tight text-[clamp(2rem,8vw,3.25rem)] leading-[1.05] text-[#F1EFE8] py-2 border-b border-[#F1EFE8]/10 transition-all duration-300"
              style={{
                transitionDelay: menuOpen ? `${idx * 55}ms` : '0ms',
                transform: menuOpen ? 'translateY(0)' : 'translateY(18px)',
                opacity: menuOpen ? 1 : 0,
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="pt-6">
          <a
            href={SITE_LINKS.roadmap}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            className="btn-primary-green w-full min-h-[52px]"
          >
            Get your roadmap
          </a>
        </div>
      </div>
    </>
  );
}
