import { useState } from 'react';
import { ArrowUpRight, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { assetUrl } from '../utils/assets';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const copy = UI_COPY[lang];

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-mark" aria-label="Ahmed Belal Home">
          <span className="brand-dot" aria-hidden="true" />
          <span>{lang === 'ar' ? 'أحمد بلال' : portfolio.personal.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {copy.nav.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-toggle"
            onClick={toggleLang}
            aria-label="Switch language"
          >
            <Languages size={15} />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          <button
            type="button"
            className="icon-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={assetUrl(portfolio.hero.cvUrl)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            {copy.resume} <ArrowUpRight size={15} />
          </a>
          <a href="#contact" className="btn btn-primary btn-sm">
            {copy.letsTalk}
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
        {copy.nav.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
          <button type="button" className="icon-toggle" onClick={toggleLang}>
            <Languages size={15} /> {lang === 'en' ? 'عربي' : 'EN'}
          </button>
          <button type="button" className="icon-toggle" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
        <a
          href={assetUrl(portfolio.hero.cvUrl)}
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary btn-sm"
          onClick={() => setMenuOpen(false)}
        >
          {copy.resume} <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}
