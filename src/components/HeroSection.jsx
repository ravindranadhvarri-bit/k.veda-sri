import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { PortraitFrame } from './PortraitFrame';
import './HeroSection.css';

const EASE = [0.22, 1, 0.36, 1];

export function HeroSection({ onDownloadResume, isDownloadingResume }) {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48]
  );
  const textY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 22]
  );

  const reveal = (delay = 0) =>
    prefersReducedMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.75, delay, ease: EASE },
        };

  return (
    <section id="top" ref={heroRef} className="hero-section">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-container">
        <div className="hero-layout">
          <motion.div className="hero-copy" style={{ y: textY }}>
            <motion.div className="hero-status" {...reveal(0.05)}>
              <span className="status-beacon" aria-hidden="true" />
              <span className="status-text">{PROFILE.availability}</span>
            </motion.div>

            <motion.p className="hero-identity" {...reveal(0.14)}>
              {PROFILE.identity}
            </motion.p>

            <motion.h1 className="hero-name" {...reveal(0.22)}>
              {PROFILE.name}
            </motion.h1>

            <motion.p className="hero-headline" {...reveal(0.32)}>
              <span>{PROFILE.headlineLead}</span>{' '}
              <em className="hero-headline-accent">{PROFILE.headlineAccent}</em>
            </motion.p>

            <motion.p className="hero-summary" {...reveal(0.42)}>
              Grounded in commerce, structured accounting workflows, and practical computer
              systems — prepared to learn fast and contribute meaningfully from day one.
            </motion.p>

            <motion.div className="hero-ctas" {...reveal(0.5)}>
              <a href="#about" className="btn-primary hero-cta-primary">
                <span>View My Profile</span>
                <ArrowUpRight size={17} strokeWidth={1.85} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="btn-secondary hero-cta-secondary"
                onClick={onDownloadResume}
                disabled={isDownloadingResume}
              >
                <ArrowDownToLine size={16} strokeWidth={1.85} aria-hidden="true" />
                <span>{isDownloadingResume ? 'Preparing Resume…' : 'Download Resume'}</span>
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-visual"
            style={{ y: portraitY }}
            {...(prefersReducedMotion
              ? { initial: false, animate: { opacity: 1 } }
              : {
                  initial: { opacity: 0, y: 28, scale: 0.98 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  transition: { duration: 0.9, delay: 0.2, ease: EASE },
                })}
          >
            <PortraitFrame />
          </motion.div>
        </div>

        <motion.div className="hero-footer-bar" {...reveal(0.62)}>
          <a href="#about" className="scroll-indicator">
            <span className="scroll-line" aria-hidden="true" />
            <span className="scroll-label">Scroll to explore</span>
            <ArrowDown size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <div className="hero-edition-meta">
            <span>PORTFOLIO</span>
            <span aria-hidden="true">/</span>
            <span>B.COM (COMPUTERS)</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
