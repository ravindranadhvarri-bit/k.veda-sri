import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import './Header.css';

export function Header({ activeSection, onDownloadResume, isDownloadingResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef(null);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setDrawerOpen(true);
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    setDrawerOpen(false);
    if (dialog?.open) {
      dialog.close();
    }
    menuBtnRef.current?.focus();
  };

  const handleDrawerLinkClick = () => {
    const dialog = dialogRef.current;
    setDrawerOpen(false);
    if (dialog?.open) {
      dialog.close();
    }
  };

  return (
    <>
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="#top" className="brand-lockup" aria-label="K. Veda Sri — Back to top">
            <span className="brand-monogram" aria-hidden="true">
              {PROFILE.shortMark}
            </span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-name">{PROFILE.name}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="desktop-nav-list">
              {NAV_LINKS.map((link) => {
                const isCurrent = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`nav-link${isCurrent ? ' is-active' : ''}`}
                      aria-current={isCurrent ? 'true' : undefined}
                    >
                      <span className="nav-index" aria-hidden="true">
                        {link.index}
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-resume-btn"
              onClick={onDownloadResume}
              disabled={isDownloadingResume}
            >
              <ArrowDownToLine size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{isDownloadingResume ? 'Checking…' : 'Resume'}</span>
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={openDrawer}
            >
              <Menu size={20} strokeWidth={1.75} aria-hidden="true" />
              <span className="mobile-menu-label">Menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        id="mobile-nav-drawer"
        className="mobile-drawer"
        aria-label="Mobile navigation"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeDrawer();
          }
        }}
      >
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-top">
            <span className="mobile-drawer-eyebrow">Navigation</span>
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={closeDrawer}
              aria-label="Close navigation menu"
              autoFocus
            >
              <X size={22} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile sections">
            <ul className="mobile-drawer-links">
              {NAV_LINKS.map((link) => {
                const isCurrent = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`mobile-drawer-link${isCurrent ? ' is-active' : ''}`}
                      aria-current={isCurrent ? 'true' : undefined}
                      onClick={handleDrawerLinkClick}
                    >
                      <span className="mobile-drawer-index">{link.index}</span>
                      <span className="mobile-drawer-text">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mobile-drawer-footer">
            <button
              type="button"
              className="btn-primary mobile-drawer-resume"
              onClick={() => {
                handleDrawerLinkClick();
                onDownloadResume();
              }}
            >
              <ArrowDownToLine size={16} strokeWidth={1.75} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mobile-drawer-email"
              onClick={handleDrawerLinkClick}
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
