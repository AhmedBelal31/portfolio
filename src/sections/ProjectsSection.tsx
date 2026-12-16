import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: readonly { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'mobile', label: 'Mobile (Flutter)' },
  { value: 'backend', label: 'Backend (.NET)' },
  { value: 'fullstack', label: 'Full-Stack' },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    activeFilter === 'all'
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === activeFilter);

  return (
    <section id="work" className="section">
      <div className="container">
        <SectionHeader
          index="01"
          label="Selected Work"
          title="Shipped systems & apps"
          subtitle="Ordered by real-world impact—starting with 100K+ download flagship apps down to full-stack .NET & ERP systems."
        />

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((filter) => {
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
            {visibleProjects.map((project, index) => {
              const isFlagship = index === 0 && project.id === 'mycic';
              return (
                <motion.div
                  key={project.id}
                  layout
                  className={isFlagship ? 'project-flagship-wrap' : undefined}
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
                    onSelect={setSelectedProject}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
