import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS, portfolio } from '../data/portfolio';
import { assetUrl } from '../utils/assets';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-mark" aria-label="Ahmed Belal Home">
          <span className="brand-dot" aria-hidden="true" />
          <span>{portfolio.personal.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href={assetUrl(portfolio.hero.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            Resume <ArrowUpRight size={15} />
          </a>
          <a href="#contact" className="btn btn-primary btn-sm">
            Let&apos;s Talk
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className={`mobile-menu ${menuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href={portfolio.hero.cvUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary btn-sm"
          onClick={() => setMenuOpen(false)}
        >
          Resume <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}
