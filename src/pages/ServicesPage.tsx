import { Reveal, SplitText } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { SERVICES, PROCESS_STEPS } from '../data/services';

export function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 80 }}>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">Services</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                05 Disciplines
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText
                text="WE SOLVE PROBLEMS WITH AI & CRAFT."
                className="type-display-xl"
              />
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
                <p className="type-lead" style={{ color: 'var(--text-secondary)', maxWidth: 500 }}>
                  AI automations, custom apps, modern websites, digital design, content
                  creation, and ad videography built to help your business grow.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {SERVICES.map((svc, idx) => (
            <Reveal key={svc.number} delay={idx * 0.05}>
              <div
                className="hero-panel"
                style={{
                  padding: 'clamp(28px, 4vw, 48px)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
                  gap: 40,
                  alignItems: 'center',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    {svc.number}
                  </span>
                  <h2 className="type-h2-md">{svc.title}</h2>
                  <p className="type-lead" style={{ color: 'var(--text-body)' }}>
                    {svc.subtitle}
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', marginTop: 8 }}>
                    {svc.capabilities.map((cap, ci) => (
                      <div
                        key={cap}
                        className="hairline-b"
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '12px 0',
                          borderTop: ci === 0 ? '1px solid var(--border-hairline)' : 'none',
                        }}
                      >
                        <span className="type-body">{cap}</span>
                        <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                          0{ci + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-img-wrap" style={{ aspectRatio: '4 / 3' }}>
                  <img src={svc.image} alt={svc.title} loading="lazy" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '96px 0' }} className="hairline-t">
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <span className="eyebrow">Process</span>
            <h2 className="type-h2" style={{ marginTop: 16 }}>
              A better way to build.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: 20,
            }}
          >
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.05}>
                <div className="hero-panel" style={{ padding: 28, height: '100%' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 28,
                    }}
                  >
                    <span className="type-mono">{step.number}</span>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      Step
                    </span>
                  </div>
                  <h3 className="type-h3" style={{ marginBottom: 10 }}>
                    {step.title}
                  </h3>
                  <p className="type-small" style={{ color: 'var(--text-body)' }}>
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
