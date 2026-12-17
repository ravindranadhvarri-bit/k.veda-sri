import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownToLine, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './ConnectSection.css';

const EASE = [0.22, 1, 0.36, 1];

function legacyCopyText(text) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement('textarea'), { value: text });
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

export function ConnectSection({ onDownloadResume, isDownloadingResume }) {
  const [copyStatus, setCopyStatus] = useState(null); // 'copied' | 'failed' | null
  const [statusMessage, setStatusMessage] = useState('');
  const timeoutRef = useRef(null);
  const lastAnnouncementRef = useRef('');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const handleCopyEmail = async () => {
    clearTimeout(timeoutRef.current);
    let ok = false;

    try {
      await navigator.clipboard.writeText(PROFILE.email);
      ok = true;
    } catch {
      try {
        ok = legacyCopyText(PROFILE.email);
      } catch {
        ok = false;
      }
    }

    let message = ok ? 'Copied email address' : 'Copy failed';
    if (message === lastAnnouncementRef.current) {
      message += '\u00A0';
    }
    lastAnnouncementRef.current = message;

    setCopyStatus(ok ? 'copied' : 'failed');
    setStatusMessage('');
    requestAnimationFrame(() => setStatusMessage(message));

    timeoutRef.current = setTimeout(() => {
      setCopyStatus(null);
      setStatusMessage('');
    }, 2200);
  };

  return (
    <section id="connect" className="section-dark connect-section" tabIndex={-1}>
      <div className="connect-ambient" aria-hidden="true" />

      <div className="container connect-container">
        <motion.div
          className="connect-header"
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.2 },
                transition: { duration: 0.7, ease: EASE },
              })}
        >
          <div className="section-eyebrow">
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>06 / Let&apos;s Connect</span>
          </div>

          <h2 className="connect-heading">
            Ready to learn, <em>ready to contribute.</em>
          </h2>

          <p className="connect-subtitle">
            For internship inquiries, entry-level opportunities, or academic and professional
            conversations, reach out directly by email.
          </p>
        </motion.div>

        <motion.div
          className="connect-panel"
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true, amount: 0.2 },
                transition: { duration: 0.7, delay: 0.1, ease: EASE },
              })}
        >
          <div className="connect-email-row">
            <div className="connect-email-label">
              <Mail size={18} strokeWidth={1.75} className="connect-mail-icon" aria-hidden="true" />
              <span>Direct Email</span>
            </div>

            <div className="connect-email-display">
              <a
                id="contact-email-address"
                href={`mailto:${PROFILE.email}`}
                className="connect-email-link"
              >
                {PROFILE.email}
              </a>

              <span className="copy-control">
                <button
                  type="button"
                  className="copy-email-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-copied={copyStatus === 'copied' ? '' : undefined}
                  data-failed={copyStatus === 'failed' ? '' : undefined}
                >
                  {copyStatus === 'copied' ? (
                    <Check size={16} strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy size={16} strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copyStatus === 'copied' ? 'Copied' : 'Copy'}</span>
                </button>
                <span className="copy-status-bubble" role="status">
                  {statusMessage}
                </span>
              </span>
            </div>
          </div>

          <div className="connect-actions">
            <a href={`mailto:${PROFILE.email}`} className="btn-primary connect-primary-cta">
              <Mail size={17} strokeWidth={1.85} aria-hidden="true" />
              <span>Let&apos;s Start a Conversation</span>
              <ArrowUpRight size={17} strokeWidth={1.85} aria-hidden="true" />
            </a>

            <button
              type="button"
              className="btn-secondary"
              onClick={onDownloadResume}
              disabled={isDownloadingResume}
            >
              <ArrowDownToLine size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>{isDownloadingResume ? 'Preparing Resume…' : 'Download Resume'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
