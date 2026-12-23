import { useState } from 'react';
import { FileText, Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ResumeTrackId } from '../types/portfolio';

interface NavbarProps {
  onOpenResume: (track?: ResumeTrackId) => void;
}

export function Navbar({ onOpenResume }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, theme, toggleLang, toggleTheme } = usePreferences();
  const copy = UI_COPY[lang];

  const handleOpenResumes = () => {
    setMenuOpen(false);
    onOpenResume('flutter');
  };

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

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleOpenResumes}
          >
            <FileText size={15} />
            <span>{copy.resume}</span>
            <span className="resume-count-badge">2</span>
          </button>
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
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={handleOpenResumes}
        >
          <FileText size={15} />
          <span>{copy.resume}</span>
          <span className="resume-count-badge">2</span>
        </button>
      </nav>
    </header>
  );
}
