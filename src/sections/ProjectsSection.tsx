import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

type FilterValue = 'all' | ProjectCategory;

export function ProjectsSection() {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filters: readonly { value: FilterValue; label: string }[] = [
    { value: 'all', label: copy.filters.all },
    { value: 'mobile', label: copy.filters.mobile },
    { value: 'backend', label: copy.filters.backend },
    { value: 'fullstack', label: copy.filters.fullstack },
  ];

  const visibleProjects =
    activeFilter === 'all'
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader
          index="02"
          label={copy.workLabel}
          title={copy.workTitle}
          subtitle={copy.workSubtitle}
        />

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {filters.map((filter) => {
            const count =
              filter.value === 'all'
                ? portfolio.projects.length
                : portfolio.projects.filter((p) => p.category === filter.value).length;

            return (
              <button
                key={filter.value}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.value}
                className={`filter-pill ${activeFilter === filter.value ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter.value)}
              >
                {filter.label} ({count})
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {(() => {
              const totalFlagships = visibleProjects.filter((p) => p.flagship).length;
              let flagshipIndex = 0;
              return visibleProjects.map((project, index) => {
                const isFlagship = Boolean(project.flagship);
                const isWideFlagship =
                  isFlagship &&
                  totalFlagships % 2 === 1 &&
                  flagshipIndex === totalFlagships - 1;
                if (isFlagship) flagshipIndex += 1;
                return (
                  <motion.div
                    key={project.id}
                    layout
                    className={isWideFlagship ? 'project-flagship-wrap' : undefined}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(index * 0.05, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <ProjectCard
                      project={project}
                      index={index}
                      isFlagship={isFlagship}
                      isWideFlagship={isWideFlagship}
                      onSelect={setSelectedProject}
                    />
                  </motion.div>
                );
              });
            })()}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
