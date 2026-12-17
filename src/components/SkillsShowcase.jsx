import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';
import './SkillsShowcase.css';

const EASE = [0.22, 1, 0.36, 1];

export function SkillsShowcase() {
  const [selectedId, setSelectedId] = useState(SKILLS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const activeSkill = SKILLS.find((skill) => skill.id === selectedId) || SKILLS[0];

  return (
    <section id="skills" className="section-ivory skills-section" tabIndex={-1}>
      <div className="container">
        <div className="skills-header">
          <div>
            <div className="section-eyebrow">
              <span className="section-eyebrow-rule" aria-hidden="true" />
              <span>03 / Core Capabilities</span>
            </div>
            <h2 className="section-heading">
              Technical <em>&amp;</em> Practical Skills
            </h2>
          </div>

          <p className="skills-header-note">
            Select any capability to inspect practical focus areas across accounting,
            administration, and systems.
          </p>
        </div>

        <div className="skills-layout">
          <ul className="skills-index-list" aria-label="Skill categories">
            {SKILLS.map((skill) => {
              const isSelected = skill.id === activeSkill.id;
              return (
                <li key={skill.id} className="skills-index-item">
                  <button
                    type="button"
                    className={`skill-row-btn${isSelected ? ' is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(skill.id)}
                    onMouseEnter={() => setSelectedId(skill.id)}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : 'skill-active-bar'}
                        className="skill-active-bar"
                        aria-hidden="true"
                      />
                    )}

                    <span className="skill-row-num">{skill.index}</span>

                    <span className="skill-row-body">
                      <span className="skill-row-title">{skill.title}</span>
                      <span className="skill-row-detail">{skill.detail}</span>
                    </span>

                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.75}
                      className="skill-row-arrow"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <aside className="skill-dossier" aria-label="Selected skill details">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                className="skill-dossier-inner"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <div className="skill-dossier-meta">
                  <span className="skill-dossier-index">{activeSkill.index}</span>
                  <span className="skill-dossier-domain">{activeSkill.domain}</span>
                </div>

                <h3 className="skill-dossier-title">{activeSkill.title}</h3>
                <p className="skill-dossier-lead">{activeSkill.detail}</p>

                <div className="skill-dossier-divider" aria-hidden="true" />

                <p className="skill-dossier-subhead">Practical Scope</p>
                <ul className="skill-focus-list">
                  {activeSkill.focusAreas.map((point) => (
                    <li key={point} className="skill-focus-item">
                      <span className="skill-focus-marker" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </aside>
        </div>
      </div>
    </section>
  );
}
