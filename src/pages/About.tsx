import { Phone, Mail, MapPin, Building2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import CTABanner from '../components/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCallModal } from '../context/CallModalContext';
import images from '../data/images';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

export default function About() {
  const { handleCallClick } = useCallModal();

  usePageTitle(
    'Om Jönssons Byggtjänst AB | Alexander Jönsson, byggfirma i Umeå och Holmsund',
    'Jönssons Byggtjänst AB drivs av Alexander Jönsson på Stenhuggaregatan 4B i Holmsund, Umeå. Nybyggnation, renovering, tillbyggnad, montage och betongarbeten i Västerbotten.'
  );

  return (
    <main style={{ fontFamily: 'var(--font-family)', background: '#ffffff' }}>

      {/* ── HERO HEADER ───────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        backgroundImage: 'url(/gallery/gallery-11.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 42%',
        paddingTop: '148px',
        paddingBottom: '64px',
        textAlign: 'center',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.84) 0%, rgba(15, 23, 42, 0.72) 100%)',
        }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <ScrollReveal animation="blur-in">
            <h1 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              margin: '0 0 14px 0',
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}>
              Om Jönssons Byggtjänst AB
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={120}>
            <p style={{
              color: 'rgba(255,255,255,0.88)',
              fontSize: '1.05rem',
              margin: '0 auto',
              maxWidth: '600px',
              lineHeight: 1.6,
            }}>
              Lokal byggfirma i Holmsund och Umeå för nybyggnation, renovering, tillbyggnad, montage och betongarbeten i Västerbotten.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── ABOUT ALEXANDER (STRAIGHTFORWARD, ZERO FLUFF) ─────── */}
      <section style={{ background: '#ffffff', padding: 'clamp(64px, 8vw, 96px) 0' }}>
        <div style={{ ...container, maxWidth: '1000px' }}>
          <div className="about-content-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(260px, 380px) 1fr',
            gap: 'clamp(32px, 5vw, 56px)',
            alignItems: 'center',
          }}>

            {/* Left: Real Photo */}
            <ScrollReveal animation="fade-right">
              <div style={{
                borderRadius: '18px',
                overflow: 'hidden',
                boxShadow: '0 16px 40px rgba(15, 23, 42, 0.12)',
                aspectRatio: '4 / 4.2',
              }}>
                <img
                  src={images.about.hero.url}
                  alt="Jönssons Byggtjänst AB arbetsbil och byggprojekt i Umeå"
                  loading="eager"
                  decoding="async"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 55%',
                    display: 'block',
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Right: Straightforward Intro + Facts */}
            <ScrollReveal animation="fade-left" delay={100}>
              <div>
                <span style={{
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  fontSize: '0.82rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '8px',
                }}>
                  Grundare &amp; ägare
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.2vw, 2.5rem)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  margin: '0 0 20px 0',
                }}>
                  Alexander Jönsson
                </h2>

                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1.02rem',
                  lineHeight: 1.75,
                  margin: '0 0 16px 0',
                }}>
                  Jag heter Alexander Jönsson och driver Jönssons Byggtjänst AB. Jag utgår från Holmsund utanför Umeå och hjälper både privatpersoner och företag i Västerbotten med nybyggnation, renovering, tillbyggnad, montage och betongarbeten.
                </p>

                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1.02rem',
                  lineHeight: 1.75,
                  margin: '0 0 28px 0',
                }}>
                  När du hör av dig pratar du direkt med mig från första samtalet tills jobbet är klart. Inga mellanhänder, raka besked och ordentligt gjort arbete.
                </p>

                {/* Straightforward Company Facts */}
                <div style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '20px 22px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '14px 20px',
                  marginBottom: '28px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <Building2 size={17} color="var(--color-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Företag</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a' }}>Jönssons Byggtjänst AB</div>
                      <div style={{ fontSize: '0.82rem', color: '#475569' }}>Org.nr: 559529-6608</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <MapPin size={17} color="var(--color-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Utgår från</div>
                      <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a' }}>Stenhuggaregatan 4B</div>
                      <div style={{ fontSize: '0.82rem', color: '#475569' }}>913 35 Holmsund</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <Phone size={17} color="var(--color-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Telefon</div>
                      <a
                        href="tel:+46765785167"
                        onClick={handleCallClick}
                        style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', textDecoration: 'none' }}
                      >
                        076-578 51 67
                      </a>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <Mail size={17} color="var(--color-primary)" style={{ marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>E-post</div>
                      <a
                        href="mailto:alexander@Jbyggtjanst.se"
                        style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0f172a', textDecoration: 'none', wordBreak: 'break-all' }}
                      >
                        alexander@Jbyggtjanst.se
                      </a>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <Button variant="primary" size="md" href="/kontakt">
                    Kontakta mig
                  </Button>
                  <Button variant="dark" size="md" href="/offert">
                    Begär offert
                  </Button>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────── */}
      <CTABanner />

      <style>{`
        @media (max-width: 820px) {
          .about-content-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </main>
  );
}
