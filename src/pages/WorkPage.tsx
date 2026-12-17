import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Reveal, SplitText, FRAMER_EASE } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { PROJECTS } from '../data/projects';

const FILTERS = [
  'All',
  'AI Apps',
  'AI Automations',
  'Websites',
  'Digital Design',
  'Content Creation',
  'Ad Videography',
];

export function WorkPage() {
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(selected));

  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 40 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 440,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">Portfolio</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                06 Projects &amp; Apps
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText text="SELECTED WORK" className="type-display-xl" />
              <div
                className="hairline-t"
                style={{
                  paddingTop: 24,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <p className="type-lead" style={{ color: 'var(--text-secondary)', maxWidth: 520 }}>
                  Apps we’ve built like AfiaPOS and Relaxo, alongside websites, AI
                  automations, content creation, and ad videography for growing businesses.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Pills */}
      <section style={{ paddingBottom: 40 }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {FILTERS.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelected(cat)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 10,
                    border: '1px solid',
                    borderColor: active ? 'var(--brand-yellow)' : 'var(--border-hairline)',
                    backgroundColor: active ? 'var(--brand-yellow)' : 'var(--surface-card)',
                    color: active ? 'var(--bg-obsidian)' : 'var(--text-secondary)',
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container">
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
              gap: 28,
            }}
          >
            {filtered.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: FRAMER_EASE }}
              >
                <Link
                  to={`/work/${project.slug}`}
                  className="card-hover"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                    <img src={project.coverImage} alt={project.title} loading="lazy" />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                      <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                        {project.number}
                      </span>
                      <h3 className="type-h3">{project.title}</h3>
                    </div>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      View Case Study ↗
                    </span>
                  </div>
                  <p className="type-small" style={{ color: 'var(--text-muted)' }}>
                    {project.sector}
                  </p>
                  <p className="type-body" style={{ color: 'var(--text-body)' }}>
                    {project.summary}
                  </p>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection
        eyebrow="Have a project in mind?"
        heading="Let’s talk."
        buttonLabel="Let’s talk"
      />
    </div>
  );
}
