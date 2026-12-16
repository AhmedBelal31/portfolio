import { motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeader
          index="03"
          label="Experience"
          title="Where I have built"
          subtitle="Hands-on engineering across product studios, startups, and independent full-stack client engagements."
        />

        <div className="experience-list">
          {portfolio.experience.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.dates}`}
              className="experience-row"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div>
                <div className="mono-label" style={{ color: 'var(--copper-bright)' }}>
                  {item.dates}
                </div>
                <div className="mono-label" style={{ marginTop: 4 }}>
                  {item.location}
                </div>
              </div>

              <div>
                <h3 className="experience-role">{item.title}</h3>
                <div className="experience-company">{item.company}</div>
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
          ))}
        </div>
      </div>
    </section>
  );
}
