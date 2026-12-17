import { motion, useReducedMotion } from 'framer-motion';
import { STRENGTHS } from '../data/portfolioData';
import './StrengthsSection.css';

const EASE = [0.22, 1, 0.36, 1];

export function StrengthsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="strengths" className="section-dark strengths-section" tabIndex={-1}>
      <div className="container">
        <div className="strengths-header">
          <div className="section-eyebrow">
            <span className="section-eyebrow-rule" aria-hidden="true" />
            <span>04 / Work Ethic</span>
          </div>
          <h2 className="section-heading">
            Personal <em>Strengths</em>
          </h2>
        </div>

        <ol className="strengths-manifesto">
          {STRENGTHS.map((item, idx) => (
            <motion.li
              key={item.number}
              className="strength-cell"
              {...(prefersReducedMotion
                ? {}
                : {
                    initial: { opacity: 0, y: 20 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, amount: 0.25 },
                    transition: { duration: 0.6, delay: idx * 0.08, ease: EASE },
                  })}
            >
              <div className="strength-top">
                <span className="strength-tag">{item.tag}</span>
                <span className="strength-roman" aria-hidden="true">
                  {item.index}
                </span>
              </div>
              <p className="strength-statement">{item.statement}</p>
              <span className="strength-number" aria-hidden="true">
                {item.number}
              </span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
