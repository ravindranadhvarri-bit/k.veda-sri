import { useEffect, useRef } from 'react';
import { FileText, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './ResumeStatusModal.css';

export function ResumeStatusModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="resume-dialog"
      aria-labelledby="resume-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="resume-dialog-card">
        <div className="resume-dialog-header">
          <span className="resume-dialog-tag">
            <FileText size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Resume Asset</span>
          </span>
          <button
            type="button"
            className="resume-dialog-close"
            onClick={onClose}
            aria-label="Close resume notice"
            autoFocus
          >
            <X size={18} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <h2 id="resume-dialog-title" className="resume-dialog-title">
          Resume PDF Not Attached Yet
        </h2>

        <p className="resume-dialog-body">
          The direct download links to <code>{PROFILE.resumePath}</code>. Once the PDF file is
          placed in the <code>assets</code> folder, clicking <strong>Download Resume</strong> will
          download it immediately.
        </p>

        <div className="resume-dialog-actions">
          <a
            href={`mailto:${PROFILE.email}?subject=Resume%20Request%20-%20K.%20Veda%20Sri`}
            className="btn-primary"
            onClick={onClose}
          >
            <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>Request via Email</span>
          </a>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
