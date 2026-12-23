import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  Server,
  Smartphone,
} from 'lucide-react';
import { getResumesCopy, UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ResumeTrackId } from '../types/portfolio';
import { assetUrl } from '../utils/assets';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';

interface ResumeSectionProps {
  onOpenResume: (track: ResumeTrackId) => void;
}

export function ResumeSection({ onOpenResume }: ResumeSectionProps) {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const resumes = getResumesCopy(lang);

  return (
    <section id="resumes" className="section">
      <div className="container">
        <SectionHeader
          index="05"
          label={copy.resumeLabel}
          title={copy.resumeTitle}
          subtitle={copy.resumeSubtitle}
        />

        <div className="resumes-grid">
          {resumes.map((item, index) => {
            const Icon = item.id === 'flutter' ? Smartphone : Server;
            const pdfUrl = assetUrl(item.fileUrl);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <TiltCard maxTilt={5}>
                  <article className={`resume-card accent-${item.accent}`}>
                    <div>
                      <div className="resume-card-top">
                        <div className="resume-track-icon" aria-hidden="true">
                          <Icon size={20} />
                        </div>
                        <div className="resume-card-badges">
                          <span className="featured-badge">{item.badge}</span>
                          <span className="resume-pages-pill">{item.pagesLabel}</span>
                        </div>
                      </div>

                      <h3 className="resume-title">{item.title}</h3>
                      <p className="resume-subtitle">{item.subtitle}</p>
                      <p className="resume-summary">{item.summary}</p>

                      <div className="resume-highlights">
                        {item.highlights.map((highlight) => (
                          <span key={highlight} className="resume-highlight-chip">
                            <CheckCircle2 size={13} />
                            <span>{highlight}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="resume-card-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onOpenResume(item.id)}
                      >
                        <Eye size={15} />
                        <span>{copy.previewCv}</span>
                      </button>

                      <a
                        href={pdfUrl}
                        download={item.downloadName}
                        className="btn btn-secondary btn-sm"
                      >
                        <Download size={15} />
                        <span>{copy.downloadPdf}</span>
                      </a>

                      <a
                        href={pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="icon-toggle"
                        aria-label={`${item.title} — ${copy.openNewTab}`}
                        title={copy.openNewTab}
                      >
                        <ExternalLink size={15} />
                      </a>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
