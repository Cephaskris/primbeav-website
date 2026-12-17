import { Link } from 'react-router-dom';
import { Reveal, SplitText, RolloverButton } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { INSIGHTS } from '../data/insights';

export function InsightsPage() {
  const featured = INSIGHTS.find((a) => a.featured) || INSIGHTS[0];
  const rest = INSIGHTS.filter((a) => a.slug !== featured.slug);

  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 48 }}>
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
              <span className="eyebrow">Insights</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Journal — 2026
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText text="IDEAS WORTH SHARING." className="type-display-xl" />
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
                  Practical thoughts on AI automations, building helpful apps, modern
                  websites, content creation, and ad videography.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section style={{ paddingBottom: 80 }}>
        <div className="container">
          <Reveal>
            <Link
              to={`/insights/${featured.slug}`}
              className="hero-panel card-hover"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: 32,
                padding: 24,
                alignItems: 'center',
              }}
            >
              <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                <img src={featured.coverImage} alt={featured.title} />
              </div>
              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="eyebrow">Featured article</span>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="type-h2-md">{featured.title}</h2>
                <p className="type-body" style={{ color: 'var(--text-body)' }}>
                  {featured.excerpt}
                </p>
                <div style={{ paddingTop: 8 }}>
                  <RolloverButton
                    label="Read Article"
                    to={`/insights/${featured.slug}`}
                    variant="light"
                  />
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* All Articles */}
      <section style={{ padding: '80px 0' }} className="hairline-t">
        <div className="container">
          <div style={{ marginBottom: 48 }}>
            <span className="eyebrow">Latest</span>
            <h2 className="type-h2" style={{ marginTop: 16 }}>
              All articles
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 28,
            }}
          >
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={i * 0.05}>
                <Link
                  to={`/insights/${article.slug}`}
                  className="card-hover"
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                    <img src={article.coverImage} alt={article.title} loading="lazy" />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      {article.number} · {article.category}
                    </span>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      {article.readTime}
                    </span>
                  </div>
                  <h3 className="type-h4">{article.title}</h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
