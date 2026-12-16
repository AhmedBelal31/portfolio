import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 26 });

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="01"
          label={copy.expLabel}
          title={copy.expTitle}
          subtitle={copy.expSubtitle}
        />

        <div ref={timelineRef} className="timeline-wrapper">
          <div className="timeline-rail" aria-hidden="true">
            <motion.div className="timeline-rail-fill" style={{ scaleY }} />
          </div>

          {portfolio.experience.map((item, index) => {
            const isCurrent = item.dates.includes('Present');
            return (
              <motion.article
                key={`${item.company}-${item.dates}`}
                className="timeline-item"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <span
                  className={`timeline-node ${isCurrent ? 'current' : ''}`}
                  aria-hidden="true"
                />

                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <div>
                      <h3 className="experience-role">{item.title}</h3>
                      <div
                        className="experience-company"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <Briefcase size={14} color="var(--copper)" />
                          {item.company}
                        </span>
                        <span style={{ opacity: 0.4 }}>·</span>
                        <span
                          className="mono-label"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
                        >
                          <MapPin size={12} /> {item.location}
                        </span>
                      </div>
                    </div>

                    <span className="timeline-date-pill">
                      {isCurrent && <span className="status-pulse" aria-hidden="true" />}
                      {item.dates}
                    </span>
                  </div>

                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.96rem' }}>
                    {item.description}
                  </p>

                  <ul className="experience-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
