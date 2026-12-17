import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import './AboutSection.css';

const EASE = [0.22, 1, 0.36, 1];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section id="about" className="section-ivory about-section" tabIndex={-1}>
      <div className="container">
        <div className="about-grid">
          <motion.div className="about-aside" {...revealProps(0)}>
            <div className="section-eyebrow">
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>01 / About</span>
            </div>
            <h2 className="section-heading">
              Purpose <em>&amp;</em> Direction
            </h2>

            <dl className="about-meta-list">
              <div className="about-meta-item">
                <dt>Profile</dt>
                <dd>{PROFILE.identity}</dd>
              </div>
              <div className="about-meta-item">
                <dt>Focus</dt>
                <dd>Commerce, Accounting &amp; Systems</dd>
              </div>
              <div className="about-meta-item">
                <dt>Availability</dt>
                <dd>Internships &amp; Entry-Level Roles</dd>
              </div>
            </dl>
          </motion.div>

          <div className="about-main">
            <motion.div className="about-quote-block" {...revealProps(0.12)}>
              <span className="about-quote-label">Career Objective</span>
              <blockquote className="about-objective">
                “{PROFILE.careerObjective}”
              </blockquote>
            </motion.div>

            <motion.div className="about-pillars" {...revealProps(0.22)}>
              <div className="about-pillar">
                <h3 className="about-pillar-title">Commerce &amp; Precision</h3>
                <p className="about-pillar-body">
                  Building a disciplined academic foundation in B.Com (Computers) with hands-on
                  familiarity in Tally Prime vouchers, ledger management, and MS Office workflows.
                </p>
              </div>
              <div className="about-pillar">
                <h3 className="about-pillar-title">Practical Curiosity</h3>
                <p className="about-pillar-body">
                  Combining structured office administration capabilities with foundational
                  understanding of computer hardware, system operations, and electrical components.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
