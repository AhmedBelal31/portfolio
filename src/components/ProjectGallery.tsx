import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectScreenshot } from '../types/portfolio';
import { assetUrl } from '../utils/assets';

interface ProjectGalleryProps {
  screenshots: readonly ProjectScreenshot[];
  projectName: string;
}

export function ProjectGallery({ screenshots, projectName }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % screenshots.length));
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [activeIndex, screenshots.length]);

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <section className="project-gallery" aria-label={`${projectName} screenshots`}>
      <span className="mono-label">App Preview / Screens ({screenshots.length})</span>
      <div className="gallery-track">
        {screenshots.map((shot, idx) => (
          <button
            key={shot.src}
            type="button"
            className="gallery-card"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Open screenshot: ${shot.caption}`}
          >
            <img src={assetUrl(shot.src)} alt={shot.caption} loading="lazy" />
            <span className="gallery-caption">{shot.caption}</span>
          </button>
        ))}
      </div>

      {activeShot && activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.caption}
          onClick={(event) => {
            event.stopPropagation();
            setActiveIndex(null);
          }}
        >
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              className="modal-close lightbox-close"
              onClick={() => setActiveIndex(null)}
              aria-label="Close screenshot viewer"
            >
              <X size={18} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={() =>
                setActiveIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
              }
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={20} />
            </button>

            <img src={assetUrl(activeShot.src)} alt={activeShot.caption} className="lightbox-img" />

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={() => setActiveIndex((activeIndex + 1) % screenshots.length)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={20} />
            </button>

            <p className="lightbox-caption">
              {activeShot.caption} · {activeIndex + 1}/{screenshots.length}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
