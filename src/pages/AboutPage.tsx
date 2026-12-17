import { Reveal, SplitText } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { TEAM_MEMBERS } from '../data/services';

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 32 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 460,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span className="eyebrow">About</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                AI Creative Agency
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText text="WE ARE PRIMBEAV." className="type-display-xl" />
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
                <p
                  className="type-lead"
                  style={{ color: 'var(--text-secondary)', maxWidth: 460 }}
                >
                  An AI-powered creative agency solving business problems through AI
                  automations, custom apps, websites, digital design, content creation,
                  and ad videography.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Architectural Banner Image */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container">
          <Reveal>
            <div
              className="card-img-wrap"
              style={{
                aspectRatio: '16 / 9',
                maxHeight: 680,
                width: '100%',
              }}
            >
              <img
                src="https://framerusercontent.com/images/io99TsYbJa5tOIhc6erdvvsYj30.jpg"
                alt="PRIMBEAV Studio Architecture"
                style={{ filter: 'grayscale(100%) contrast(1.04)' }}
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Philosophy (Asymmetric 2-column split) */}
      <section style={{ padding: '88px 0' }} className="hairline-t">
        <div className="container">
          <div
            className="about-split"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(220px, 34%) 1fr',
              gap: 48,
              alignItems: 'start',
            }}
          >
            <Reveal>
              <span className="eyebrow">Our philosophy</span>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <Reveal delay={0.06}>
                <h2 className="type-h2-md" style={{ lineHeight: 1.04 }}>
                  <span style={{ display: 'block', color: 'var(--text-white)' }}>
                    Solve real problems.
                  </span>
                  <span style={{ display: 'block', color: 'var(--text-white)' }}>
                    Design with clarity.
                  </span>
                  <span style={{ display: 'block', color: 'var(--text-muted)' }}>
                    Build with AI.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 540 }}>
                  We believe technology and creativity work best when they make life
                  easier. We listen to what your business is facing and craft practical
                  AI solutions, apps, and visuals that deliver real value.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach (Asymmetric 2-column split) */}
      <section style={{ padding: '88px 0' }} className="hairline-t">
        <div className="container">
          <div
            className="about-split"
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(220px, 34%) 1fr',
              gap: 48,
              alignItems: 'start',
            }}
          >
            <Reveal>
              <span className="eyebrow">Our approach</span>
            </Reveal>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <Reveal delay={0.06}>
                <h2 className="type-h2-md" style={{ lineHeight: 1.04 }}>
                  <span style={{ display: 'block', color: 'var(--text-white)' }}>
                    Think smart.
                  </span>
                  <span style={{ display: 'block', color: 'var(--text-white)' }}>
                    Create boldly.
                  </span>
                  <span style={{ display: 'block', color: 'var(--text-muted)' }}>
                    Automate the rest.
                  </span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="type-body" style={{ color: 'var(--text-body)', maxWidth: 540 }}>
                  Alongside client websites, content, and ad videography, we build our
                  own AI-powered apps like AfiaPOS and Relaxo—with more helpful products
                  on the way.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Studio in Numbers (High-contrast Light Card) */}
      <section style={{ padding: '64px 0' }}>
        <div className="container">
          <Reveal>
            <div
              style={{
                borderRadius: 'var(--radius-card)',
                backgroundColor: '#f1f2f4',
                color: '#09090a',
                padding: 'clamp(36px, 5vw, 64px)',
                display: 'flex',
                flexDirection: 'column',
                gap: 56,
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <span
                  className="eyebrow"
                  style={{ color: '#5c5f66' }}
                >
                  Studio in numbers
                </span>
                <h2
                  className="type-h2-md"
                  style={{ color: '#09090a', maxWidth: '18ch' }}
                >
                  Creativity powered by intelligent execution.
                </h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                  gap: 32,
                  paddingTop: 32,
                  borderTop: '1px solid rgba(9, 9, 10, 0.12)',
                }}
              >
                {[
                  { value: '30+', label: 'Projects Delivered' },
                  { value: '50+', label: 'AI Automations' },
                  { value: '02+', label: 'Original Apps' },
                  { value: '05', label: 'Core Services' },
                ].map((item, i) => (
                  <div key={item.label} style={{ opacity: i === 2 ? 0.55 : 1 }}>
                    <p
                      className="type-display-l"
                      style={{ color: '#09090a', fontSize: 'clamp(40px, 4.5vw, 72px)' }}
                    >
                      {item.value}
                    </p>
                    <p
                      className="type-small"
                      style={{ color: '#5c5f66', marginTop: 10 }}
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Team (5-column grayscale portrait grid) */}
      <section style={{ padding: '96px 0' }}>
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
            <div>
              <span className="eyebrow">Team</span>
              <h2 className="type-h2-md" style={{ marginTop: 16, maxWidth: '12ch' }}>
                The people behind the work.
              </h2>
            </div>
            <p className="type-small" style={{ color: 'var(--text-body)', maxWidth: 280 }}>
              A small, senior team. The people you meet are the people who do the work.
            </p>
          </div>

          <div
            className="team-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
              gap: 20,
            }}
          >
            {TEAM_MEMBERS.map((member, i) => (
              <Reveal key={member.name} delay={i * 0.05}>
                <div
                  className="card-hover"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div className="card-img-wrap" style={{ aspectRatio: '3 / 4' }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      style={{ filter: 'grayscale(100%) contrast(1.05)' }}
                    />
                  </div>
                  <div>
                    <h3 className="type-body" style={{ fontWeight: 500 }}>
                      {member.name}
                    </h3>
                    <p
                      className="type-small"
                      style={{ color: 'var(--text-muted)', marginTop: 2 }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Work with us"
        heading="LET’S SOLVE YOUR NEXT BIG CHALLENGE."
        description="Tell us about your business goals—whether you need AI automations, a custom app, a website, or ad videography."
        theme="light"
      />

      <style>{`
        @media (max-width: 960px) {
          .about-split { grid-template-columns: 1fr !important; gap: 20px !important; }
          .team-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 540px) {
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
