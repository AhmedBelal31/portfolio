import { motion } from 'framer-motion';
import { Database, Server, Smartphone } from 'lucide-react';
import { getAboutCopy, UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import { SectionHeader } from '../components/SectionHeader';

export function AboutSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const { about, process } = getAboutCopy(lang);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          index="04"
          label={copy.archLabel}
          title={copy.archTitle}
          subtitle={copy.archSubtitle}
        />

        <motion.div
          className="arch-canvas"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mono-label">{copy.liveFlowLabel}</span>
          <div className="arch-flow">
            <div className="arch-node">
              <Smartphone size={20} color="var(--copper)" />
              <h3>{copy.archNodes[0].title}</h3>
              <p>{copy.archNodes[0].desc}</p>
            </div>

            <div className="arch-pipe" aria-hidden="true">
              <span className="arch-packet" />
            </div>

            <div className="arch-node">
              <Server size={20} color="var(--amber)" />
              <h3>{copy.archNodes[1].title}</h3>
              <p>{copy.archNodes[1].desc}</p>
            </div>

            <div className="arch-pipe" aria-hidden="true">
              <span className="arch-packet" style={{ animationDelay: '0.8s' }} />
            </div>

            <div className="arch-node">
              <Database size={20} color="var(--emerald)" />
              <h3>{copy.archNodes[2].title}</h3>
              <p>{copy.archNodes[2].desc}</p>
            </div>
          </div>
        </motion.div>

        <div className="about-grid">
          <p className="about-lead">{about.lead}</p>
          <p className="about-body">{about.body}</p>
        </div>

        <div className="process-grid">
          {process.map((step, index) => (
            <motion.article
              key={step.index}
              className="process-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <span className="mono-label" style={{ color: 'var(--copper)' }}>
                {step.index}
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
