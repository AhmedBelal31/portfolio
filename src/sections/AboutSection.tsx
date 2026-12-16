import { motion } from 'framer-motion';
import { Database, Server, Smartphone } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { SectionHeader } from '../components/SectionHeader';

export function AboutSection() {
  const { about, process } = portfolio;

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label="System Architecture"
          title="Built from the inside out"
          subtitle="Good software feels effortless on the surface because its architecture is disciplined underneath."
        />

        <motion.div
          className="arch-canvas"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mono-label">LIVE END-TO-END FLOW · FLUTTER ⇄ ASP.NET CORE</span>
          <div className="arch-flow">
            <div className="arch-node">
              <Smartphone size={20} color="var(--copper)" />
              <h3>01. Flutter Client</h3>
              <p>Cubit/Bloc state, Dio interceptors, Hive offline cache &amp; 60fps UI.</p>
            </div>

            <div className="arch-pipe" aria-hidden="true">
              <span className="arch-packet" />
            </div>

            <div className="arch-node">
              <Server size={20} color="var(--amber)" />
              <h3>02. ASP.NET Core API</h3>
              <p>Clean Architecture layers, JWT Auth, SignalR hubs &amp; SOLID services.</p>
            </div>

            <div className="arch-pipe" aria-hidden="true">
              <span className="arch-packet" style={{ animationDelay: '0.8s' }} />
            </div>

            <div className="arch-node">
              <Database size={20} color="var(--emerald)" />
              <h3>03. SQL Server &amp; EF Core</h3>
              <p>Indexed relational schemas, Repository/Unit of Work &amp; fast LINQ queries.</p>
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
