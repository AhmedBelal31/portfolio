import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { SectionHeader } from '../components/SectionHeader';
import { TiltCard } from '../components/TiltCard';

export function SkillsSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];

  return (
    <section id="stack" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label={copy.skillsLabel}
          title={copy.skillsTitle}
          subtitle={copy.skillsSubtitle}
        />

        <div className="skills-grid">
          {portfolio.skillGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <TiltCard maxTilt={5}>
                <article className="skill-card">
                  <div className="skill-card-header">
                    <span className="mono-label" style={{ color: 'var(--copper)' }}>
                      {group.index}
                    </span>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                  </div>

                  <div className="skill-tags">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
