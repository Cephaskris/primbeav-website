import { Reveal, SplitText } from '../components/MotionPrimitives';

function LegalLayout({
  title,
  updated,
  paragraphs,
}: {
  title: string;
  updated: string;
  paragraphs: string[];
}) {
  return (
    <div>
      <section style={{ paddingTop: 16, paddingBottom: 64 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 360,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">Legal</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                PRIMBEAV Studio
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <SplitText text={title} className="type-display-xl" />
              <div
                className="hairline-t"
                style={{
                  paddingTop: 20,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  {updated}
                </span>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ paddingBottom: 120 }}>
        <div className="container" style={{ maxWidth: 780 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p className="type-lead" style={{ color: 'var(--text-body)' }}>
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="hero-panel" style={{ padding: 28, marginTop: 24 }}>
                <span className="eyebrow">Questions?</span>
                <h2 className="type-h4" style={{ marginTop: 10 }}>
                  <a href="mailto:hello@primbeav.com">hello@primbeav.com</a>
                </h2>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      updated="Last updated — October 2026"
      paragraphs={[
        'At PRIMBEAV, we respect your privacy and are committed to protecting the information you share with us.',
        'We only collect information necessary to communicate with you, respond to inquiries, provide our services, and improve our website experience.',
        'We do not sell or rent personal information to third parties.',
        'For questions regarding privacy, contact us at the address below.',
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      updated="Last updated — October 2026"
      paragraphs={[
        'By accessing the PRIMBEAV website, you agree to use the website for lawful purposes and respect all intellectual property rights associated with its content.',
        'All designs, images, written content, branding, and other materials displayed on this website are owned by or licensed to PRIMBEAV unless otherwise stated.',
        'Unauthorized reproduction or redistribution is prohibited.',
      ]}
    />
  );
}
