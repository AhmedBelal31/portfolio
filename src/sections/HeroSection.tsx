import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MapPin, Terminal } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { assetUrl } from '../utils/assets';
import { MagneticButton } from '../components/MagneticButton';
import { TiltCard } from '../components/TiltCard';

export function HeroSection() {
  const { hero, personal } = portfolio;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const asideY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section id="top" ref={sectionRef} className="section-hero">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            style={{ y: titleY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-eyebrow">
              <span className="status-pulse" aria-hidden="true" />
              <span className="mono-label" style={{ color: 'var(--ink-primary)' }}>
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="serif-display hero-title">
              {hero.headlineLine1} <em>{hero.headlineItalic}</em> {hero.headlineLine2}
            </h1>

            <p className="hero-intro">{hero.intro}</p>

            <div className="hero-cta">
              <MagneticButton href="#work" className="btn btn-primary">
                Explore Selected Work <ArrowDownRight size={17} />
              </MagneticButton>
              <MagneticButton
                href={assetUrl(hero.cvUrl)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Download CV <ArrowUpRight size={17} />
              </MagneticButton>
            </div>
          </motion.div>

          <motion.aside
            style={{ y: asideY }}
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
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
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
