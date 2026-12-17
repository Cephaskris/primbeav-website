import { Link, useParams } from 'react-router-dom';
import { Reveal, SplitText, RolloverButton } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import { SHOP_PRODUCTS, buildShopWhatsAppUrl } from '../data/shop';

export function ShopDetailPage() {
  const { slug } = useParams();
  const product = SHOP_PRODUCTS.find((p) => p.slug === slug) || SHOP_PRODUCTS[0];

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
              <span className="eyebrow">{product.category}</span>
              <Link to="/shop" className="type-mono" style={{ color: 'var(--text-muted)' }}>
                All products •
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              <SplitText text={product.title} className="type-h2" />
              <div
                className="hairline-t"
                style={{
                  paddingTop: 20,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  {product.format} &nbsp;•&nbsp; {product.badge}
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
              <img src={product.coverImage} alt={product.title} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Details & Purchase */}
      <section style={{ paddingBottom: 96 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          <Reveal>
            <p className="type-lead" style={{ color: 'var(--text-secondary)', marginBottom: 40 }}>
              {product.description}
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="hero-panel" style={{ padding: 'clamp(24px, 4vw, 40px)', marginBottom: 32 }}>
              <span className="eyebrow">What’s included</span>
              <div style={{ display: 'flex', flexDirection: 'column', marginTop: 20 }}>
                {product.features.map((feat, idx) => (
                  <div
                    key={feat}
                    className="hairline-b"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                      padding: '14px 0',
                      borderTop: idx === 0 ? '1px solid var(--border-hairline)' : 'none',
                    }}
                  >
                    <span className="type-body">{feat}</span>
                    <span className="type-mono" style={{ color: 'var(--brand-yellow)' }}>
                      0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32 }}>
                <RolloverButton
                  label="Order on WhatsApp"
                  href={buildShopWhatsAppUrl(product)}
                  variant="light"
                />
                <RolloverButton label="Back to Shop" to="/shop" variant="dark" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection theme="light" />
    </div>
  );
}
