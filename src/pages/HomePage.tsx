import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, SplitText, RolloverButton, FRAMER_EASE } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { PROJECTS } from '../data/projects';
import { SERVICES, PROCESS_STEPS, TESTIMONIALS, CLIENTS } from '../data/services';

const MARQUEE_ITEMS = [
  'AI Automations',
  'AI-Powered Apps',
  'Websites & Digital Design',
  'Content Creation',
  'Ad Videography',
];

export function HomePage() {
  const [activeService, setActiveService] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const featuredProjects = PROJECTS.slice(0, 4);

  return (
    <div>
      {/* HERO SECTION */}
      <section style={{ paddingBottom: 24 }}>
        <div className="container">
          <div
            style={{
              position: 'relative',
              minHeight: 'calc(100vh - 104px)',
              borderRadius: 'var(--radius-card)',
              border: '1px solid var(--border-hairline)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 'clamp(24px, 3vw, 40px)',
              backgroundColor: 'var(--surface-card)',
            }}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                pointerEvents: 'none',
              }}
            >
              <source src="/hero-bg.mp4" type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(9, 9, 10, 0.35) 0%, rgba(9, 9, 10, 0.2) 45%, rgba(9, 9, 10, 0.72) 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Top Meta Bar */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
              }}
            >
              <span className="eyebrow" style={{ color: 'var(--text-body)' }}>
                AI-Powered Creative Agency
              </span>
              <span className="type-mono" style={{ color: 'var(--text-body)' }}>
                AI · Apps · Websites · Media
              </span>
            </div>

            {/* Center/Lower Headline + Bottom Row */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                gap: 36,
                marginTop: 'auto',
                paddingTop: 64,
              }}
            >
              <div>
                <SplitText
                  text="AI-POWERED CREATIVITY."
                  className="type-hero"
                  style={{ color: 'var(--text-white)' }}
                  delay={0.05}
                />
                <SplitText
                  text="BUILT FOR GROWTH."
                  className="type-hero"
                  style={{ color: 'rgba(166, 169, 176, 0.58)' }}
                  delay={0.18}
                  as="h1"
                />
              </div>

              <div
                className="hairline-t"
                style={{
                  paddingTop: 28,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: 24,
                }}
              >
                <p
                  className="type-lead"
                  style={{ color: 'var(--text-secondary)', maxWidth: 480 }}
                >
                  We are a creative agency using AI to solve real business problems—building
                  smart automations, custom apps, modern websites, digital design, content,
                  and ad videography.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <RolloverButton label="View Our Work" to="/work" variant="light" />
                  <RolloverButton label="Start a Project" to="/contact" variant="dark" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="hairline-t hairline-b" style={{ padding: '22px 0', overflow: 'hidden' }}>
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{
            display: 'flex',
            whiteSpace: 'nowrap',
            width: 'max-content',
            gap: 48,
          }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span
                key={idx}
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'clamp(16px, 1.4vw, 22px)',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 48,
                }}
              >
                <span>{item}</span>
                <span style={{ opacity: 0.35 }}>·</span>
              </span>
            )
          )}
        </motion.div>
      </section>

      {/* THE STUDIO (Asymmetric 2-column split + larger heading) */}
      <section style={{ padding: '120px 0' }}>
        <div className="container">
          <div
            className="home-split"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(220px, 34%) 1fr',
              gap: 48,
              alignItems: 'start',
            }}
          >
            <Reveal>
              <span className="eyebrow">The studio</span>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <Reveal delay={0.08}>
                <h2
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(36px, 4.4vw, 66px)',
                    fontWeight: 500,
                    lineHeight: 1.02,
                    letterSpacing: '-0.045em',
                    maxWidth: '18ch',
                  }}
                >
                  We turn business challenges into{' '}
                  <span style={{ color: 'var(--text-muted)' }}>
                    smart digital solutions.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="type-lead" style={{ color: 'var(--text-body)', maxWidth: 600 }}>
                  PRIMBEAV Services is an AI-powered creative agency focused on solving
                  real business problems. From AI automations and custom apps like AfiaPOS
                  and Relaxo to websites, digital design, content creation, and ad
                  videography, we build work that moves your business forward.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div>
                  <RolloverButton label="More About PRIMBEAV" to="/about" variant="dark" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section style={{ padding: '112px 0' }} className="hairline-t">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 56,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="eyebrow">Selected work</span>
              <h2 className="type-h2">
                Selected <span style={{ color: 'var(--text-muted)' }}>work</span>
              </h2>
            </div>
            <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 400 }}>
              AI-powered apps, websites, automations, and ad campaigns crafted to solve
              real problems and drive measurable growth.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
              gap: 24,
            }}
          >
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.06}>
                <Link
                  to={`/work/${project.slug}`}
                  className="card-hover"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div
                    className="card-img-wrap"
                    style={{ aspectRatio: '16 / 10', position: 'relative' }}
                  >
                    <img
                      src={project.coverImage}
                      alt={`${project.title} project cover`}
                      loading="lazy"
                    />
                    <span
                      className="type-mono"
                      style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        padding: '5px 10px',
                        borderRadius: 6,
                        backgroundColor: 'rgba(9, 9, 10, 0.72)',
                        border: '1px solid rgba(255, 255, 255, 0.14)',
                        color: 'var(--text-white)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {project.number}
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: 16,
                    }}
                  >
                    <h3 className="type-h3">{project.title}</h3>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      View Case Study →
                    </span>
                  </div>
                  <p className="type-small" style={{ color: 'var(--text-muted)' }}>
                    {project.tagLine}
                  </p>
                  <p className="type-body" style={{ color: 'var(--text-body)' }}>
                    {project.summary}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 56, display: 'flex', justifyContent: 'center' }}>
            <RolloverButton label="View All Work" to="/work" variant="light" />
          </div>
        </div>
      </section>

      {/* WHAT WE DO (Large Interactive Typography List + Right Preview Card) */}
      <section style={{ padding: '112px 0' }} className="hairline-t">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 64,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="eyebrow">What we do</span>
              <h2 className="type-h2" style={{ maxWidth: '14ch' }}>
                From first idea to{' '}
                <span style={{ color: 'var(--text-muted)' }}>final experience.</span>
              </h2>
            </div>
            <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 400 }}>
              We combine creative direction with AI technology to deliver practical
              solutions that help your business save time, stand out, and scale.
            </p>
          </div>

          <div
            className="services-split"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr minmax(280px, 360px)',
              gap: 48,
              alignItems: 'start',
            }}
          >
            {/* Left Large Interactive Service List */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {SERVICES.map((svc, idx) => {
                const active = activeService === idx;
                return (
                  <button
                    key={svc.number}
                    type="button"
                    onMouseEnter={() => setActiveService(idx)}
                    onClick={() => setActiveService(idx)}
                    className="hairline-b"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '22px 0',
                      background: 'transparent',
                      borderLeft: 'none',
                      borderRight: 'none',
                      borderTop: idx === 0 ? '1px solid var(--border-hairline)' : 'none',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'color 0.25s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                      <span
                        className="type-mono"
                        style={{
                          color: active ? 'var(--text-white)' : 'var(--text-muted)',
                        }}
                      >
                        {svc.number}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: 'clamp(24px, 3vw, 44px)',
                          fontWeight: 500,
                          lineHeight: 1.05,
                          letterSpacing: '-0.035em',
                          textTransform: 'uppercase',
                          color: active ? 'var(--text-white)' : '#44464e',
                          transition: 'color 0.25s ease',
                        }}
                      >
                        {svc.title}
                      </span>
                    </div>
                    {active && (
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          backgroundColor: 'var(--brand-yellow)',
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right Compact Preview Card */}
            <div className="hero-panel" style={{ padding: 20 }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={SERVICES[activeService].number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: FRAMER_EASE }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                    <img
                      src={SERVICES[activeService].image}
                      alt={SERVICES[activeService].title}
                    />
                  </div>
                  <h3 className="type-h4">{SERVICES[activeService].title}</h3>
                  <p className="type-small" style={{ color: 'var(--text-body)' }}>
                    {SERVICES[activeService].homeDescription}
                  </p>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    {SERVICES[activeService].homeTags}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div style={{ marginTop: 56, display: 'flex', justifyContent: 'center' }}>
            <RolloverButton label="Explore Services" to="/services" variant="light" />
          </div>
        </div>
      </section>

      {/* ABOUT PRIMBEAV & STATS (High-Contrast Light Off-White Card) */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <Reveal>
            <div
              style={{
                borderRadius: 'var(--radius-card)',
                backgroundColor: '#f1f2f4',
                color: '#09090a',
                padding: 'clamp(28px, 4.5vw, 56px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 56,
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                  gap: 48,
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    borderRadius: 'var(--radius-card)',
                    overflow: 'hidden',
                    aspectRatio: '1 / 1',
                  }}
                >
                  <img
                    src="https://framerusercontent.com/images/COpQoJE7EWbRJlJNJoebLQ6ToM.jpg"
                    alt="PRIMBEAV studio"
                    loading="lazy"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      filter: 'grayscale(100%) contrast(1.05)',
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                  <span className="eyebrow" style={{ color: '#5c5f66' }}>
                    About PRIMBEAV
                  </span>
                  <h2 className="type-h2-md" style={{ color: '#09090a' }}>
                    We believe creativity and AI should{' '}
                    <span style={{ color: '#74777f' }}>solve real problems.</span>
                  </h2>
                  <p className="type-lead" style={{ color: '#2b2d33' }}>
                    Great design gets attention, and smart technology turns that attention
                    into lasting results.
                  </p>
                  <p className="type-body" style={{ color: '#5c5f66' }}>
                    Whether we are automating a workflow, launching helpful apps like
                    AfiaPOS and Relaxo, building your website, or shooting your next ad
                    campaign, PRIMBEAV Services makes modern technology simple and useful.
                  </p>
                  <div style={{ paddingTop: 8 }}>
                    <RolloverButton label="More About PRIMBEAV" to="/about" variant="dark" />
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
                  gap: 28,
                  paddingTop: 32,
                  borderTop: '1px solid rgba(9, 9, 10, 0.12)',
                }}
              >
                {[
                  { value: '30+', label: 'Projects Delivered' },
                  { value: '50+', label: 'AI Workflows Built' },
                  { value: '02+', label: 'Original Apps Live' },
                  { value: '100%', label: 'Problem-Focused' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="type-display-l"
                      style={{
                        color: '#09090a',
                        fontSize: 'clamp(40px, 4.5vw, 68px)',
                      }}
                    >
                      {stat.value}
                    </p>
                    <p className="type-small" style={{ color: '#5c5f66', marginTop: 8 }}>
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROCESS (Full-Width Horizontal Stacked Rows: 01 Discover .. 05 Launch) */}
      <section style={{ padding: '112px 0' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 48,
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <span className="eyebrow">Process</span>
              <h2 className="type-h2">
                A better way <span style={{ color: 'var(--text-muted)' }}>to build.</span>
              </h2>
            </div>
            <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 400 }}>
              We keep the process collaborative, focused, and intentional—from the first
              conversation to the final launch.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.05}>
                <div
                  className="hero-panel process-row"
                  style={{
                    padding: 'clamp(24px, 3vw, 36px)',
                    display: 'grid',
                    gridTemplateColumns: '140px 1fr 1.2fr',
                    alignItems: 'center',
                    gap: 24,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: 'clamp(36px, 4vw, 56px)',
                      fontWeight: 500,
                      letterSpacing: '-0.04em',
                      color: '#44464e',
                      lineHeight: 1,
                    }}
                  >
                    {step.number}
                  </span>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      Step
                    </span>
                    <h3 className="type-h3">{step.title}</h3>
                  </div>

                  <p className="type-body" style={{ color: 'var(--text-body)' }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: '112px 0' }} className="hairline-t">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              marginBottom: 40,
            }}
          >
            <span className="eyebrow">Testimonials</span>
            <h2 className="type-h2">
              What our <span style={{ color: 'var(--text-muted)' }}>clients say</span>
            </h2>
          </div>

          <div className="hero-panel" style={{ padding: 'clamp(32px, 5vw, 56px)' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 32,
              }}
            >
              <span
                style={{
                  fontSize: 36,
                  lineHeight: 1,
                  color: 'var(--text-muted)',
                  fontFamily: 'serif',
                }}
              >
                “
              </span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35, ease: FRAMER_EASE }}
                style={{ display: 'flex', flexDirection: 'column', gap: 36 }}
              >
                <h3 className="type-h2-md" style={{ maxWidth: '28ch' }}>
                  {TESTIMONIALS[activeTestimonial].quote}
                </h3>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 16,
                    paddingTop: 24,
                  }}
                  className="hairline-t"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <img
                      src={TESTIMONIALS[activeTestimonial].avatar}
                      alt={TESTIMONIALS[activeTestimonial].author}
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '1px solid var(--border-hairline)',
                      }}
                    />
                    <div>
                      <p className="type-body" style={{ fontWeight: 500 }}>
                        {TESTIMONIALS[activeTestimonial].author}
                      </p>
                      <p className="type-small" style={{ color: 'var(--text-muted)' }}>
                        {TESTIMONIALS[activeTestimonial].role}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                        )
                      }
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        border: '1px solid var(--border-hairline)',
                        backgroundColor: 'var(--surface-card)',
                        cursor: 'pointer',
                      }}
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                      }
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        border: '1px solid var(--border-hairline)',
                        backgroundColor: 'var(--surface-card)',
                        cursor: 'pointer',
                      }}
                    >
                      →
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section style={{ padding: '112px 0' }} className="hairline-t">
        <div className="container">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
            <span className="eyebrow">Clients</span>
            <h2 className="type-h2">
              Trusted by <span style={{ color: 'var(--text-muted)' }}>ambitious brands.</span>
            </h2>
          </div>

          <div
            className="clients-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              borderTop: '1px solid var(--border-hairline)',
              borderLeft: '1px solid var(--border-hairline)',
            }}
          >
            {CLIENTS.map((client) => (
              <div
                key={client}
                style={{
                  padding: '40px 24px',
                  borderRight: '1px solid var(--border-hairline)',
                  borderBottom: '1px solid var(--border-hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  className="type-h4"
                  style={{ color: 'var(--text-muted)', letterSpacing: '0.02em' }}
                >
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Have a challenge or big idea?"
        heading="LET’S BUILD SOMETHING SMART."
        description="Tell us what your business needs—an AI automation, a custom app, a new website, or ad videography—and we will turn it into a clear, working solution."
        theme="light"
      />

      <style>{`
        @media (max-width: 960px) {
          .home-split, .services-split {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .process-row {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .clients-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </div>
  );
}
