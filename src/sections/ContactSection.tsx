import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Eye,
  FileText,
  Globe,
  Mail,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { getResumesCopy, UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ResumeTrackId } from '../types/portfolio';
import { MagneticButton } from '../components/MagneticButton';

interface ContactSectionProps {
  onOpenResume: (track: ResumeTrackId) => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const resumes = getResumesCopy(lang);
  const [copied, setCopied] = useState(false);
  const { social, personal } = portfolio;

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
              {resumes.map((cv) => (
                <button
                  key={cv.id}
                  type="button"
                  className="social-pill"
                  onClick={() => onOpenResume(cv.id)}
                >
                  <FileText size={15} />
                  <span>{cv.shortTitle}</span>
                  <Eye size={14} />
                </button>
              ))}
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
