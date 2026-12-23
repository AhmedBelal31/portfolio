import { useEffect, useId, useRef } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Server,
  Smartphone,
  X,
} from 'lucide-react';
import { getResumesCopy, UI_COPY } from '../data/i18n';
import { usePreferences } from '../context/PreferencesContext';
import type { ResumeTrackId } from '../types/portfolio';
import { assetUrl } from '../utils/assets';

interface ResumeModalProps {
  activeTrack: ResumeTrackId | null;
  onSelectTrack: (track: ResumeTrackId) => void;
  onClose: () => void;
}

export function ResumeModal({
  activeTrack,
  onSelectTrack,
  onClose,
}: ResumeModalProps) {
  const { lang } = usePreferences();
  const copy = UI_COPY[lang];
  const resumes = getResumesCopy(lang);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeTrack !== null && !dialog.open) {
      dialog.showModal();
    } else if (activeTrack === null && dialog.open) {
      dialog.close();
    }
  }, [activeTrack]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };
    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const active =
    resumes.find((item) => item.id === activeTrack) ?? resumes[0];
  const pdfUrl = assetUrl(active.fileUrl);

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog"
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="resume-dialog-header">
        <div>
          <span className="mono-label">{copy.resumeLabel}</span>
          <h1 id={titleId} className="resume-dialog-title">
            {copy.resumeModalTitle}
          </h1>
        </div>

        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label={copy.closeModal}
        >
          <X size={18} />
        </button>
      </div>

      <div className="resume-tabs" role="tablist" aria-label={copy.resumeModalTitle}>
        {resumes.map((item) => {
          const isSelected = item.id === active.id;
          const Icon = item.id === 'flutter' ? Smartphone : Server;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`resume-tab ${isSelected ? 'active' : ''} accent-${item.accent}`}
              onClick={() => onSelectTrack(item.id)}
            >
              <Icon size={16} />
              <span>{item.shortTitle}</span>
              <span className="resume-tab-meta">{item.pagesLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="resume-toolbar">
        <div className="resume-toolbar-info">
          <p className="resume-toolbar-subtitle">{active.subtitle}</p>
          <span className="resume-ats-badge">
            <CheckCircle2 size={13} />
            <span>{copy.resumeModalBadge}</span>
          </span>
        </div>

        <div className="resume-toolbar-actions">
          <a
            href={pdfUrl}
            download={active.downloadName}
            className="btn btn-primary btn-sm"
          >
            <Download size={15} />
            <span>{copy.downloadPdf}</span>
          </a>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={15} />
            <span>{copy.openNewTab}</span>
          </a>
        </div>
      </div>

      <div className="resume-viewer-shell">
        {activeTrack !== null && (
          <iframe
            key={active.id}
            src={`${pdfUrl}#toolbar=1&navpanes=0&view=FitH`}
            title={active.title}
            className="resume-pdf-frame"
          />
        )}
      </div>

      <p className="resume-preview-hint">{copy.resumeMobileHint}</p>
    </dialog>
  );
}
