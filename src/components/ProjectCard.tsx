import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { assetUrl } from '../utils/assets';
import { ProjectLinks } from './ProjectLinks';
import { TiltCard } from './TiltCard';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isFlagship?: boolean;
  isWideFlagship?: boolean;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
  isFlagship = false,
  isWideFlagship = false,
  onSelect,
}: ProjectCardProps) {
  const indexLabel = String(index + 1).padStart(2, '0');
  const detailsLabel = project.screenshots?.length
    ? `Architecture & Screens (${project.screenshots.length})`
    : 'Architecture & Details';

  if (isWideFlagship) {
    return (
      <TiltCard maxTilt={3}>
        <article className="project-card flagship">
          {project.banner && (
            <div
              className={`flagship-media ${project.bannerStyle === 'portrait' ? 'portrait' : 'landscape'}`}
            >
              <img src={assetUrl(project.banner)} alt={`${project.name} showcase`} />
            </div>
          )}

          <div className="flagship-body">
            <div>
              <div className="project-card-top">
                <div className="project-identity">
                  <div className="project-icon" style={{ backgroundColor: project.iconBg }}>
                    {project.image ? (
                      <img src={assetUrl(project.image)} alt={`${project.name} icon`} />
                    ) : (
                      <span>{project.iconText}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-type">
                      {project.type} · {project.year}
                    </p>
                  </div>
                </div>
                <span className="featured-badge">#{indexLabel} · Flagship</span>
              </div>

              {project.metrics && (
                <div className="impact-strip">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="impact-pill">
                      <span className="impact-value">{metric.value}</span>
                      <span className="impact-label">{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <p className="project-desc">{project.description}</p>

              {project.story && <div className="story-callout">{project.story}</div>}

              <div className="tech-list">
                {project.tech.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="project-card-footer">
              <button type="button" className="inline-link" onClick={() => onSelect(project)}>
                {detailsLabel} <ArrowUpRight size={15} />
              </button>

              <div className="project-links">
                <ProjectLinks project={project} variant="inline" />
              </div>
            </div>
          </div>
        </article>
      </TiltCard>
    );
  }

  if (isFlagship) {
    return (
      <TiltCard maxTilt={4}>
        <article className="project-card flagship-grid">
          <div>
            {project.banner && (
              <div
                className={`flagship-grid-media ${project.bannerStyle === 'portrait' ? 'portrait' : 'landscape'}`}
              >
                <img
                  src={assetUrl(project.banner)}
                  alt={`${project.name} showcase`}
                  loading="lazy"
                />
              </div>
            )}

            <div className="project-card-top">
              <div className="project-identity">
                <div className="project-icon" style={{ backgroundColor: project.iconBg }}>
                  {project.image ? (
                    <img
                      src={assetUrl(project.image)}
                      alt={`${project.name} icon`}
                      loading="lazy"
                    />
                  ) : (
                    <span>{project.iconText}</span>
                  )}
                </div>
                <div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-type">
                    {project.type} · {project.year}
                  </p>
                </div>
              </div>
              <span className="featured-badge">#{indexLabel} · Flagship</span>
            </div>

            {project.metrics && (
              <div className="impact-strip">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="impact-pill">
                    <span className="impact-value">{metric.value}</span>
                    <span className="impact-label">{metric.label}</span>
                  </div>
                ))}
              </div>
            )}

            <p className="project-desc">{project.description}</p>

            {project.story && <div className="story-callout">{project.story}</div>}

            <div className="tech-list">
              {project.tech.map((item) => (
                <span key={item} className="tech-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="project-card-footer">
            <button type="button" className="inline-link" onClick={() => onSelect(project)}>
              {detailsLabel} <ArrowUpRight size={15} />
            </button>

            <div className="project-links">
              <ProjectLinks project={project} variant="inline" />
            </div>
          </div>
        </article>
      </TiltCard>
    );
  }

  return (
    <TiltCard maxTilt={5}>
      <article className={`project-card ${project.featured ? 'featured' : ''}`}>
        <div>
          {project.banner && (
            <div className="project-banner">
              <img src={assetUrl(project.banner)} alt={`${project.name} preview`} loading="lazy" />
            </div>
          )}

          <div className="project-card-top">
            <div className="project-identity">
              <div className="project-icon" style={{ backgroundColor: project.iconBg }}>
                {project.image ? (
                  <img
                    src={assetUrl(project.image)}
                    alt={`${project.name} icon`}
                    loading="lazy"
                  />
                ) : (
                  <span>{project.iconText}</span>
                )}
              </div>
              <div>
                <h3 className="project-name">{project.name}</h3>
                <p className="project-type">
                  {project.type} · {project.year}
                </p>
              </div>
            </div>

            <span className="project-index">{indexLabel}</span>
          </div>

          {project.metrics && (
            <div className="impact-strip">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="impact-pill">
                  <span className="impact-value">{metric.value}</span>
                  <span className="impact-label">{metric.label}</span>
                </div>
              ))}
            </div>
          )}

          <p className="project-desc">{project.description}</p>

          <div className="tech-list">
            {project.tech.map((item) => (
              <span key={item} className="tech-tag">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="project-card-footer">
          <button type="button" className="inline-link" onClick={() => onSelect(project)}>
            {detailsLabel} <ArrowUpRight size={15} />
          </button>

          <div className="project-links">
            <ProjectLinks project={project} variant="inline" />
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
