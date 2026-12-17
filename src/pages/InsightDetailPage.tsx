import { Link, useParams } from 'react-router-dom';
import { Reveal, SplitText } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { INSIGHTS } from '../data/insights';

export function InsightDetailPage() {
  const { slug } = useParams();
  const article = INSIGHTS.find((a) => a.slug === slug) || INSIGHTS[0];

  return (
    <div>
      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 48 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 380,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">{article.category}</span>
              <Link to="/insights" className="type-mono" style={{ color: 'var(--text-muted)' }}>
                All insights •
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <SplitText text={article.title} className="type-h2" />
              <div className="hairline-t" style={{ paddingTop: 20 }}>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  {article.date} &nbsp;•&nbsp; {article.readTime}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cover */}
      <section style={{ paddingBottom: 64 }}>
        <div className="container">
          <Reveal>
            <div className="card-img-wrap" style={{ aspectRatio: '21 / 9' }}>
              <img src={article.coverImage} alt={article.title} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Body */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container" style={{ maxWidth: 820 }}>
          <Reveal>
            <p className="type-lead" style={{ color: 'var(--text-secondary)', marginBottom: 48 }}>
              {article.intro}
            </p>
          </Reveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            {article.sections.map((sec, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <div className="hairline-t" style={{ paddingTop: 28 }}>
                  <h2 className="type-h3" style={{ marginBottom: 12 }}>
                    {sec.heading}
                  </h2>
                  <p className="type-body" style={{ color: 'var(--text-body)' }}>
                    {sec.body}
                  </p>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="hero-panel" style={{ padding: 32, marginTop: 16 }}>
                <span className="eyebrow">In short</span>
                <p className="type-h3" style={{ marginTop: 12 }}>
                  {article.takeaway}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
