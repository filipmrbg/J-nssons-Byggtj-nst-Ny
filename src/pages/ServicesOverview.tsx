import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import CTABanner from '../components/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';
import services, { ServiceItem } from '../data/services';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

export default function ServicesOverview() {
  usePageTitle(
    'Byggtjänster i Umeå | Nybyggnation, renovering, tillbyggnad, uterum, montage och betongarbeten | Jönssons Byggtjänst AB i Umeå och Västerbotten',
    'Utforska våra byggtjänster i Umeå och Västerbotten: Nybyggnation i lösvirke, renovering med ROT-avdrag, tillbyggnad, uterum, montage och totalentreprenad.'
  );

  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let id = hash.replace('#', '');
      if (id === 'ombyggnation') id = 'tillbyggnad';
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          const yOffset = -100;
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash]);

  const scrollToSection = (slug: string) => {
    const element = document.getElementById(slug);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.history.pushState(null, '', `#${slug}`);
    }
  };

  return (
    <main style={{ fontFamily: 'var(--font-family)', background: '#ffffff' }}>

      {/* ── HERO HEADER ──────────── */}
      <section style={{
        position: 'relative',
        backgroundImage: 'url(/gallery/gallery-7.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
        paddingTop: '140px',
        paddingBottom: '46px',
        textAlign: 'center',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.82) 0%, rgba(15, 23, 42, 0.72) 100%)' }} />

        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <ScrollReveal animation="blur-in">
            <h1 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
              margin: '0 0 16px 0',
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
            }}>
              Våra Tjänster
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={150}>
            <p style={{
              color: 'rgba(255,255,255,0.85)',
              fontSize: '1.08rem',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}>
              Jönssons Byggtjänst AB erbjuder professionella byggtjänster inom nyproduktion, renovering, montage och betong i Umeå och hela Västerbotten.
            </p>
          </ScrollReveal>
        </div>
      </section>


      {/* ── QUICK NAV JUMP BAR (NON-STICKY) ──────────────────── */}
      <div style={{
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        padding: '24px 0',
      }}>
        <div style={container}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}>
            {services.map((svc) => (
              <button
                key={svc.slug}
                onClick={() => scrollToSection(svc.slug)}
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '999px',
                  padding: '10px 22px',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  color: '#334155',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  fontFamily: 'var(--font-family)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-primary)';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.borderColor = 'var(--color-primary)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.color = '#334155';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {svc.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── DETAILED SERVICE SECTIONS (ALTERNATING LAYOUT) ──────────── */}
      <div>
        {services.map((svc: ServiceItem, index: number) => {
          const isEven = index % 2 === 0;

          return (
            <section
              key={svc.slug}
              id={svc.slug}
              style={{
                padding: 'clamp(44px, 6vw, 72px) 0',
                background: isEven ? '#ffffff' : '#f8fafc',
                borderBottom: index < services.length - 1 ? '1px solid #e2e8f0' : 'none',
              }}
            >
              <div style={container}>
                <div
                  className="service-row-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '50px',
                    alignItems: 'center',
                  }}
                >

                  {/* Image Column */}
                  <div className="service-img-col" style={{ order: isEven ? 1 : 2 }}>
                    <ScrollReveal animation={isEven ? 'fade-right' : 'fade-left'}>
                      <div style={{
                        position: 'relative',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)',
                        border: '3px solid #ffffff',
                        aspectRatio: '4/3',
                        background: '#0f172a',
                      }}>
                        <img
                          src={svc.image}
                          alt={svc.title}
                          loading="eager"
                          decoding="async"
                          fetchPriority={index < 2 ? "high" : "auto"}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: svc.imagePosition || 'center',
                            display: 'block',
                          }}
                        />
                      </div>
                    </ScrollReveal>
                  </div>

                  {/* Content Column */}
                  <div className="service-text-col" style={{ order: isEven ? 2 : 1 }}>
                    <ScrollReveal animation={isEven ? 'fade-left' : 'fade-right'}>
                      {svc.tag && (
                        <span style={{
                          color: 'var(--color-primary)',
                          fontWeight: 700,
                          fontSize: '0.85rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.08em',
                          display: 'block',
                          marginBottom: '8px',
                        }}>
                          {svc.tag}
                        </span>
                      )}
                      <h2 style={{
                        color: 'var(--color-text-dark)',
                        fontWeight: 800,
                        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                        letterSpacing: '-0.03em',
                        margin: '0 0 16px 0',
                        lineHeight: 1.2,
                      }}>
                        {svc.title}
                      </h2>
                      <p style={{
                        color: 'var(--color-gray-600)',
                        fontSize: '1.02rem',
                        lineHeight: 1.75,
                        margin: '0 0 24px 0',
                        whiteSpace: 'pre-line',
                      }}>
                        {svc.detailedDescription}
                      </p>

                      {/* Highlights */}
                      {svc.highlights && svc.highlights.length > 0 && (
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                          gap: '10px 16px',
                          marginBottom: '28px',
                        }}>
                          {svc.highlights.map((h, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <CheckCircle2 size={18} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                              <span style={{ fontSize: '0.92rem', color: '#334155', fontWeight: 600 }}>
                                {h}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Action Button */}
                      <Link
                        to="/offert"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          background: 'var(--color-primary)',
                          color: '#ffffff',
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          padding: '14px 28px',
                          borderRadius: 'var(--border-radius-pill)',
                          textDecoration: 'none',
                          boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
                          transition: 'all 0.25s ease',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'var(--color-primary-hover)';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'var(--color-primary)';
                          e.currentTarget.style.transform = 'translateY(0)';
                        }}
                      >
                        Begär offert för {svc.title} <ArrowRight size={16} />
                      </Link>
                    </ScrollReveal>
                  </div>

                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── CTA BANNER ────────────────────────────────────────── */}
      <CTABanner />

      <style>{`
        @media (max-width: 820px) {
          .service-row-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .service-img-col {
            order: 1 !important;
          }
          .service-text-col {
            order: 2 !important;
          }
        }
      `}</style>
    </main>
  );
}
