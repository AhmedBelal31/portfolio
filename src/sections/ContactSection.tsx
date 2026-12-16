import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Globe, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { assetUrl } from '../utils/assets';
import { MagneticButton } from '../components/MagneticButton';

export function ContactSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const [copied, setCopied] = useState(false);
  const { social, personal, hero } = portfolio;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${social.email}`;
    }
  };

  return (
    <footer id="contact" className="contact-band">
      <div className="container">
        <div className="contact-grid">
          <div>
            <span className="mono-label">{copy.contactLabel}</span>
            <h2 className="serif-display contact-title">
              {copy.contactTitle1} <em>{copy.contactTitleAccent}</em>
            </h2>
            <p className="contact-sub">{copy.contactSub}</p>
          </div>

          <div className="contact-actions">
            <MagneticButton onClick={handleCopyEmail} className="contact-email-btn">
              <Mail size={16} color="var(--copper)" />
              <span>{social.email}</span>
              {copied ? <Check size={15} color="var(--emerald)" /> : <Copy size={15} />}
            </MagneticButton>

            <div className="social-row">
              <a href={social.github} target="_blank" rel="noreferrer" className="social-pill">
                <Code2 size={15} /> GitHub <ArrowUpRight size={14} />
              </a>
              <a href={social.linkedin} target="_blank" rel="noreferrer" className="social-pill">
                <Globe size={15} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href={assetUrl(hero.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
              >
                Resume PDF <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {personal.fullName}. {copy.rights}
          </span>
          <span className="mono-label" style={{ color: 'var(--emerald)' }}>
            ● {personal.availability}
          </span>
        </div>
      </div>
    </footer>
  );
}
