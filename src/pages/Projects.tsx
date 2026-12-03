import ScrollReveal from '../components/ScrollReveal';
import ProjectsGallery from '../components/ProjectsGallery';
import CTABanner from '../components/CTABanner';
import { usePageTitle } from '../hooks/usePageTitle';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

export default function Projects() {
  usePageTitle(
    'Våra projekt och referenser | Byggfirma i Umeå | Nybyggnation, uterum, bastu, badrum och tak av Jönssons Byggtjänst AB i Västerbotten',
    'Se genomförda byggprojekt av Jönssons Byggtjänst AB i Umeå och Västerbotten: nyproduktion av fritidshus, garage i Obbola, uterum, bastubyggen, badrum och takbyten.'
  );

  return (
    <main style={{ fontFamily: 'var(--font-family)', background: '#ffffff' }}>
      {/* ── HERO HEADER ──────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        backgroundImage: 'url(/gallery/gallery-7.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 30%',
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
            <span style={{
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '10px',
            }}>
              Referenser
            </span>
            <h1 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(2.1rem, 4.4vw, 3.3rem)',
              margin: '0 0 16px 0',
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
            }}>
              Våra projekt i Umeå och Västerbotten
            </h1>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={140}>
            <p style={{
              color: 'rgba(255,255,255,0.88)',
              fontSize: '1.06rem',
              maxWidth: '640px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}>
              Ett urval av genomförda uppdrag inom nybyggnation, uterum, tillbyggnader, bastubyggen, badrum och takbyten. Klicka på valfri bild för att se den i helskärm.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FULL FILTERABLE PROJECTS GRID ────────────────────── */}
      <ProjectsGallery standalone />

      {/* ── CTA BANNER ───────────────────────────────────────── */}
      <CTABanner />
    </main>
  );
}
