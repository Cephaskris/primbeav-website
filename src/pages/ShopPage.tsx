import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Reveal, SplitText, RolloverButton, FRAMER_EASE } from '../components/MotionPrimitives';
import { CTASection } from '../components/CTASection';
import {
  SHOP_PRODUCTS,
  ShopCategory,
  buildShopWhatsAppUrl,
} from '../data/shop';

const FILTERS: ('All' | ShopCategory)[] = [
  'All',
  'Available Apps',
  'Website Templates',
  'Design & Logo Kits',
  'Canva Templates',
];

export function ShopPage() {
  const [selected, setSelected] = useState<'All' | ShopCategory>('All');

  const featured = SHOP_PRODUCTS.find((p) => p.featured) || SHOP_PRODUCTS[0];
  const filtered =
    selected === 'All'
      ? SHOP_PRODUCTS.filter((p) => p.slug !== featured.slug)
      : SHOP_PRODUCTS.filter((p) => p.category === selected);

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
              <span className="eyebrow">Shop</span>
              <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                Apps · Websites · Design · Canva
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              <SplitText text="DIGITAL TOOLS READY TO LAUNCH." className="type-display-xl" />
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
                <p className="type-lead" style={{ color: 'var(--text-secondary)', maxWidth: 540 }}>
                  Shop our available AI-powered apps, ready-to-launch website templates,
                  logo &amp; graphic design kits, and editable Canva templates.
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  Scroll •
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product */}
      <section style={{ paddingBottom: 72 }}>
        <div className="container">
          <Reveal>
            <div
              className="hero-panel card-hover"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
                gap: 32,
                padding: 24,
                alignItems: 'center',
              }}
            >
              <Link
                to={`/shop/${featured.slug}`}
                className="card-img-wrap"
                style={{ aspectRatio: '16 / 10', display: 'block' }}
              >
                <img src={featured.coverImage} alt={featured.title} />
              </Link>

              <div style={{ padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span className="eyebrow">{featured.badge}</span>
                </div>
                <Link to={`/shop/${featured.slug}`}>
                  <h2 className="type-h2-md">{featured.title}</h2>
                </Link>
                <p className="type-body" style={{ color: 'var(--text-body)' }}>
                  {featured.excerpt}
                </p>
                <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                  {featured.category} · {featured.format}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 6 }}>
                  <RolloverButton
                    label="Order via WhatsApp"
                    href={buildShopWhatsAppUrl(featured)}
                    variant="light"
                  />
                  <RolloverButton
                    label="View Details"
                    to={`/shop/${featured.slug}`}
                    variant="dark"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Catalog & Category Filters */}
      <section style={{ padding: '80px 0' }} className="hairline-t">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: 24,
              marginBottom: 40,
            }}
          >
            <div>
              <span className="eyebrow">Catalog</span>
              <h2 className="type-h2" style={{ marginTop: 14 }}>
                Browse <span style={{ color: 'var(--text-muted)' }}>products</span>
              </h2>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {FILTERS.map((cat) => {
                const active = selected === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelected(cat)}
                    style={{
                      padding: '10px 16px',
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

          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
              gap: 28,
            }}
          >
            {filtered.map((product) => (
              <motion.div
                key={product.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: FRAMER_EASE }}
                className="hero-panel card-hover"
                style={{
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 18,
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <Link
                    to={`/shop/${product.slug}`}
                    className="card-img-wrap"
                    style={{ aspectRatio: '16 / 10', position: 'relative', display: 'block' }}
                  >
                    <img src={product.coverImage} alt={product.title} loading="lazy" />
                  </Link>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      {product.category}
                    </span>
                    <span className="type-mono" style={{ color: 'var(--text-muted)' }}>
                      {product.badge}
                    </span>
                  </div>

                  <Link to={`/shop/${product.slug}`}>
                    <h3 className="type-h4">{product.title}</h3>
                  </Link>

                  <p className="type-small" style={{ color: 'var(--text-body)' }}>
                    {product.excerpt}
                  </p>
                </div>

                <div
                  className="hairline-t"
                  style={{
                    paddingTop: 16,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <RolloverButton
                    label="Buy on WhatsApp"
                    href={buildShopWhatsAppUrl(product)}
                    variant="light"
                  />
                  <Link
                    to={`/shop/${product.slug}`}
                    className="type-mono"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Details →
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection
        eyebrow="Need something custom?"
        heading="WE ALSO BUILD BESPOKE SOLUTIONS."
        description="Want a custom-built app, bespoke website, or full brand identity tailored specifically to your business? Tell us what you need."
        theme="light"
      />
    </div>
  );
}
