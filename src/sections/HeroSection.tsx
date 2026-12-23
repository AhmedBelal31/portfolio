import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDownRight,
  Download,
  Eye,
  FileText,
  MapPin,
  Server,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { getHeroCopy, getResumesCopy, UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ResumeTrackId } from '../types/portfolio';
import { assetUrl } from '../utils/assets';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';

const WORD_EASE = [0.22, 1, 0.36, 1] as const;

function AnimatedWords({
  text,
  startIndex,
  isAccent = false,
}: {
  text: string;
  startIndex: number;
  isAccent?: boolean;
}) {
  const words = text.split(' ');

  return (
    <>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="word-mask">
          <motion.span
            className={`word-inner ${isAccent ? 'hero-accent-wrap' : ''}`}
            initial={{ y: '115%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: 0.08 + (startIndex + idx) * 0.065,
              ease: WORD_EASE,
            }}
          >
            {word}
            {isAccent && idx === words.length - 1 && (
              <motion.span
                className="hero-accent-underline"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 0.6,
                  delay: 0.25 + (startIndex + words.length) * 0.065,
                  ease: WORD_EASE,
                }}
                aria-hidden="true"
              />
            )}
          </motion.span>
        </span>
      ))}
    </>
  );
}

interface HeroSectionProps {
  onOpenResume: (track?: ResumeTrackId) => void;
}

export function HeroSection({ onOpenResume }: HeroSectionProps) {
  const { lang } = usePreferences();
  const hero = getHeroCopy(lang);
  const copy = UI_COPY[lang];
  const resumes = getResumesCopy(lang);
  const { personal } = portfolio;

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const asideY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const line1Count = hero.headlineLine1.split(' ').length;
  const accentCount = hero.headlineItalic.split(' ').length;

  return (
    <section id="top" ref={sectionRef} className="section-hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div style={{ y: titleY }} key={lang}>
            <motion.div
              className="hero-eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: WORD_EASE }}
            >
              <span className="status-pulse" aria-hidden="true" />
              <span className="mono-label" style={{ color: 'var(--ink-primary)' }}>
                {hero.eyebrow}
              </span>
            </motion.div>

            <h1 className="serif-display hero-title">
              <AnimatedWords text={hero.headlineLine1} startIndex={0} />
              <AnimatedWords text={hero.headlineItalic} startIndex={line1Count} isAccent />
              <AnimatedWords text={hero.headlineLine2} startIndex={line1Count + accentCount} />
            </h1>

            <motion.p
              className="hero-intro"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.58, ease: WORD_EASE }}
            >
              {hero.intro}
            </motion.p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.72, ease: WORD_EASE }}
            >
              <MagneticButton href="#work" className="btn btn-primary">
                {copy.exploreWork} <ArrowDownRight size={17} />
              </MagneticButton>
              <MagneticButton
                onClick={() => onOpenResume('flutter')}
                className="btn btn-secondary"
              >
                <FileText size={16} />
                <span>{copy.downloadCv}</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              className="hero-cv-quick"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.8, ease: WORD_EASE }}
            >
              <span className="hero-cv-label mono-label">{copy.quickCvLabel}:</span>
              {resumes.map((cv) => {
                const Icon = cv.id === 'flutter' ? Smartphone : Server;
                return (
                  <div key={cv.id} className={`hero-cv-chip accent-${cv.accent}`}>
                    <button
                      type="button"
                      className="hero-cv-chip-view"
                      onClick={() => onOpenResume(cv.id)}
                    >
                      <Icon size={13} />
                      <span>{cv.shortTitle}</span>
                      <Eye size={13} />
                    </button>
                    <a
                      href={assetUrl(cv.fileUrl)}
                      download={cv.downloadName}
                      className="hero-cv-chip-dl"
                      aria-label={`${copy.downloadPdf} — ${cv.shortTitle}`}
                      title={`${copy.downloadPdf} — ${cv.shortTitle}`}
                    >
                      <Download size={13} />
                    </a>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          <motion.aside
            style={{ y: asideY }}
            initial={{ opacity: 0, scale: 0.96, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: WORD_EASE }}
          >
            <TiltCard maxTilt={8}>
              <div className="portrait-card">
                <div className="portrait-frame">
                  <img src={assetUrl(personal.photo)} alt={personal.fullName} />
                  <div className="portrait-overlay-badge">
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{personal.name}</div>
                      <div className="mono-label" style={{ fontSize: '0.68rem' }}>
                        {personal.shortRole}
                      </div>
                    </div>
                    <span
                      className="mono-label"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                    >
                      <MapPin size={12} /> {personal.location}
                    </span>
                  </div>
                </div>

                <div className="telemetry-strip">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Terminal size={13} color="var(--copper)" />
                    Flutter ⇄ ASP.NET Core
                  </span>
                  <span style={{ color: 'var(--emerald)' }}>● 200 OK · LIVE</span>
                </div>
              </div>
            </TiltCard>
          </motion.aside>
        </div>

        <motion.div
          className="metrics-strip"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.82, ease: WORD_EASE }}
        >
          {hero.metrics.map((metric) => (
            <div key={metric.label} className="metric-cell">
              <div className="metric-value">{metric.value}</div>
              <div className="metric-label">{metric.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
