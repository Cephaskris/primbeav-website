import { Reveal, RolloverButton } from './MotionPrimitives';

export function CTASection({
  eyebrow = 'Have a challenge or big idea?',
  heading = 'Let’s build something smart.',
  description = 'Tell us what your business is facing—whether you need AI automations, a custom app, a new website, or ad videography—and we will build the right solution.',
  buttonLabel = 'Start a Project',
  theme = 'dark',
}: {
  eyebrow?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  theme?: 'dark' | 'light';
}) {
  const isLight = theme === 'light';

  return (
    <section style={{ padding: '72px 0' }} className="hairline-t">
      <div className="container">
        <Reveal>
          <div
            className={isLight ? undefined : 'hero-panel'}
            style={{
              borderRadius: 'var(--radius-card)',
              padding: 'clamp(36px, 5.5vw, 72px)',
              background: isLight
                ? 'linear-gradient(180deg, #b8bac0 0%, #e4e5e9 55%, #f1f2f4 100%)'
                : undefined,
              color: isLight ? '#09090a' : 'var(--text-white)',
              display: 'flex',
              flexDirection: 'column',
              gap: 36,
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <span
                className="eyebrow"
                style={{ color: isLight ? '#4a4d54' : 'var(--text-muted)' }}
              >
                {eyebrow}
              </span>
              {isLight && (
                <span
                  aria-hidden="true"
                  style={{
                    fontSize: 28,
                    lineHeight: 1,
                    color: '#09090a',
                    fontWeight: 400,
                  }}
                >
                  ✻
                </span>
              )}
            </div>

            <h2
              className="type-h2"
              style={{
                maxWidth: '16ch',
                color: isLight ? '#09090a' : 'var(--text-white)',
                textTransform: isLight ? 'uppercase' : undefined,
              }}
            >
              {heading}
            </h2>

            <div
              style={{
                paddingTop: 28,
                borderTop: isLight
                  ? '1px solid rgba(9, 9, 10, 0.14)'
                  : '1px solid var(--border-hairline)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <p
                className="type-body"
                style={{
                  color: isLight ? '#3d4047' : 'var(--text-body)',
                  maxWidth: 460,
                }}
              >
                {description}
              </p>

              <RolloverButton
                label={buttonLabel}
                to="/contact"
                variant={isLight ? 'dark' : 'light'}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
