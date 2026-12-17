import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="footer-name">{PROFILE.name}</span>
          <span className="footer-sep" aria-hidden="true">
            /
          </span>
          <span className="footer-role">{PROFILE.identity}</span>
        </div>

        <div className="footer-right">
          <span className="footer-year">© 2026</span>
          <a href="#top" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
