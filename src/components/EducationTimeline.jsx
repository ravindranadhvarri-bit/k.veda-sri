import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EDUCATION } from '../data/portfolioData';
import './EducationTimeline.css';

const EASE = [0.22, 1, 0.36, 1];

export function EducationTimeline() {
  const timelineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="section-dark education-section" tabIndex={-1}>
      <div className="container">
        <div className="education-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>02 / Academic Foundation</span>
          </div>
          <h2 className="section-heading">
            Education <em>Timeline</em>
          </h2>
        </div>

        <div ref={timelineRef} className="timeline-shell">
          <div className="timeline-track" aria-hidden="true">
            <motion.div
              className="timeline-track-fill"
              style={{ scaleY: prefersReducedMotion ? 1 : spineScaleY }}
            />
          </div>

          <ol className="timeline-list">
            {EDUCATION.map((item, idx) => (
              <motion.li
                key={item.id}
                className={`timeline-item${idx === 0 ? ' is-current' : ''}`}
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 24 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, amount: 0.25 },
                      transition: { duration: 0.65, delay: idx * 0.1, ease: EASE },
                    })}
              >
                <div className="timeline-node" aria-hidden="true">
                  <span className="timeline-node-core" />
                </div>

                <div className="timeline-period-col">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-status-pill">{item.status}</span>
                </div>

                <div className="timeline-content-col">
                  <span className="timeline-discipline">{item.discipline}</span>
                  <h3 className="timeline-degree">{item.degree}</h3>
                  <p className="timeline-institution">{item.institution}</p>
                  {item.university && (
                    <p className="timeline-university">{item.university}</p>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
