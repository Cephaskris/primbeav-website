import { Link, useParams } from 'react-router-dom';
import { Reveal, SplitText, RolloverButton } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { PROJECTS } from '../data/projects';

export function WorkDetailPage() {
  const { slug } = useParams();
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? PROJECTS[idx] : PROJECTS[0];
  const nextProject = PROJECTS[(idx >= 0 ? idx + 1 : 1) % PROJECTS.length];

  return (
    <div>
      {/* Back to All Work */}
      <section style={{ paddingTop: 16 }}>
        <div className="container">
          <RolloverButton
            label="← Back to All Work"
            to="/work"
            variant="dark"
            showDot={false}
          />
        </div>
      </section>

      {/* Hero */}
      <section style={{ paddingTop: 16, paddingBottom: 40 }}>
        <div className="container">
          <div
            className="hero-panel"
            style={{
              padding: 'clamp(28px, 4vw, 48px)',
              minHeight: 420,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 48,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="eyebrow">Case study</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Case Study — {project.year}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <SplitText text={project.title} className="type-display-xl" />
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
                  {project.summary}
                </p>
                {project.liveUrl ? (
                  <RolloverButton
                    label={project.liveLabel || 'Visit Live Project ↗'}
                    href={project.liveUrl}
                    variant="light"
                  />
                ) : (
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    Scroll •
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metadata Row */}
      <section style={{ paddingBottom: 48 }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 24,
              paddingTop: 24,
              paddingBottom: 24,
            }}
            className="hairline-t hairline-b"
          >
            <div>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Client
              </span>
              <p className="type-body" style={{ marginTop: 8 }}>
                {project.client}
              </p>
            </div>
            <div>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Year
              </span>
              <p className="type-body" style={{ marginTop: 8 }}>
                {project.year}
              </p>
            </div>
            <div>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Sector
              </span>
              <p className="type-body" style={{ marginTop: 8 }}>
                {project.sector}
              </p>
            </div>
            <div>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Services
              </span>
              <p className="type-body" style={{ marginTop: 8 }}>
                {project.services.join(', ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cover Image */}
      <section style={{ paddingBottom: 80 }}>
        <div className="container">
          <Reveal>
            <div className="card-img-wrap" style={{ aspectRatio: '16 / 9' }}>
              <img src={project.coverImage} alt={project.title} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Narrative 01-04 */}
      <section style={{ paddingBottom: 80 }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {[
            { num: '01', title: 'Overview', body: project.overview },
            { num: '02', title: 'The Challenge', body: project.challenge },
            { num: '03', title: 'Our Approach', body: project.approach },
            { num: '04', title: 'The Result', body: project.result },
          ].map((sec, i) => (
            <Reveal key={sec.num} delay={i * 0.05}>
              <div
                className="hairline-t"
                style={{
                  paddingTop: 32,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: 24,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                  <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                    {sec.num}
                  </span>
                  <h2 className="type-h3">{sec.title}</h2>
                </div>
                <p className="type-lead" style={{ color: 'var(--text-body)', whiteSpace: 'pre-line' }}>
                  {sec.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      {project.galleryImages.length > 0 && (
        <section style={{ paddingBottom: 80 }}>
          <div
            className="container"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))',
              gap: 24,
            }}
          >
            {project.galleryImages.map((img, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="card-img-wrap" style={{ aspectRatio: '16 / 10' }}>
                  <img src={img} alt={`${project.title} gallery ${i + 1}`} loading="lazy" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Live Project Launch Bar */}
      {project.liveUrl && (
        <section style={{ paddingBottom: 72 }}>
          <div className="container">
            <Reveal>
              <div
                className="hero-panel"
                style={{
                  padding: 'clamp(28px, 4vw, 44px)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 24,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <span className="eyebrow">Experience it live</span>
                  <h2 className="type-h3">
                    Explore {project.title} in action
                  </h2>
                </div>
                <RolloverButton
                  label={project.liveLabel || 'Visit Live Project ↗'}
                  href={project.liveUrl}
                  variant="light"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Next Project */}
      <section style={{ padding: '72px 0' }} className="hairline-t">
        <div className="container">
          <Reveal>
            <div
              className="hero-panel"
              style={{
                padding: 'clamp(32px, 5vw, 56px)',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <div>
                <span className="eyebrow">Next project</span>
                <Link to={`/work/${nextProject.slug}`}>
                  <h2 className="type-display-l" style={{ marginTop: 12 }}>
                    {nextProject.title}
                  </h2>
                </Link>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <RolloverButton
                  label="← Back to All Work"
                  to="/work"
                  variant="dark"
                  showDot={false}
                />
                <RolloverButton
                  label="Explore Next Project"
                  to={`/work/${nextProject.slug}`}
                  variant="light"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
