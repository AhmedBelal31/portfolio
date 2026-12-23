import { ArrowUpRight, BookOpen, Code2, Globe } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectLinksProps {
  project: ProjectItem;
  variant: 'inline' | 'button';
}

export function ProjectLinks({ project, variant }: ProjectLinksProps) {
  const isButton = variant === 'button';
  const secondaryClass = isButton ? 'btn btn-secondary btn-sm' : 'inline-link';
  const primaryClass = isButton ? 'btn btn-primary btn-sm' : 'inline-link';

  return (
    <>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className={primaryClass}
        >
          <Globe size={14} /> Live App <ArrowUpRight size={14} />
        </a>
      )}
      {project.apiDocsUrl && (
        <a
          href={project.apiDocsUrl}
          target="_blank"
          rel="noreferrer"
          className={secondaryClass}
        >
          <BookOpen size={14} /> API Docs <ArrowUpRight size={14} />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={project.liveUrl ? secondaryClass : primaryClass}
          aria-label={`${project.name} GitHub`}
        >
          <Code2 size={14} /> {isButton ? 'View Repository' : 'GitHub'}
        </a>
      )}
      {project.playStore && (
        <a
          href={project.playStore}
          target="_blank"
          rel="noreferrer"
          className={secondaryClass}
        >
          {isButton ? 'Google Play' : 'Play Store'} <ArrowUpRight size={14} />
        </a>
      )}
      {project.appStore && (
        <a
          href={project.appStore}
          target="_blank"
          rel="noreferrer"
          className={secondaryClass}
        >
          App Store <ArrowUpRight size={14} />
        </a>
      )}
    </>
  );
}
