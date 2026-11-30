import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Button from './Button';
import images from '../data/images';

interface ProjectItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  objectPosition?: string;
}

const projects: ProjectItem[] = [
  {
    id: '7',
    image: images.gallery[6]?.url || '/gallery/gallery-7.jpg',
    alt: 'Nyproduktion av fritidshus - Jönssons Byggtjänst AB',
    title: 'Nyproduktion av fritidshus',
    description: 'Nybyggd trävilla med stora gavelpartier och stående träpanel',
    objectPosition: 'center 25%',
  },
  {
    id: '8',
    image: images.gallery[7]?.url || '/gallery/gallery-8.jpg',
    alt: 'Uterum och altan under tak - Jönssons Byggtjänst AB',
    title: 'Uterum & altan under tak',
    description: 'Nybyggt inglasat uterum och skyddad uteplats i klassisk stil',
    objectPosition: 'center 42%',
  },
  {
    id: '10',
    image: images.gallery[9]?.url || '/gallery/gallery-10.jpg',
    alt: 'Bastu och relax - Jönssons Byggtjänst AB',
    title: 'Bastu & relax',
    description: 'Platsbyggd bastu med glasdörr, vedeldat aggregat och furupanel',
    objectPosition: 'center 55%',
  },
  {
    id: '11',
    image: images.gallery[10]?.url || '/gallery/gallery-11.jpg',
    alt: 'Stomresning och montage - Jönssons Byggtjänst AB',
    title: 'Stomresning & montage',
    description: 'Effektivt montage av stomme och takkonstruktion med kran',
    objectPosition: 'center 42%',
  },
  {
    id: '9',
    image: images.gallery[8]?.url || '/gallery/gallery-9.jpg',
    alt: 'Tillbyggnad med skjutpartier - Jönssons Byggtjänst AB',
    title: 'Tillbyggnad & uterum',
    description: 'Tillbyggnad med spröjsade fönster, skjutpartier och trätrall',
    objectPosition: 'center 58%',
  },
  {
    id: '12',
    image: images.gallery[11]?.url || '/gallery/gallery-12.jpg',
    alt: 'Nyproduktion i fjällmiljö - Jönssons Byggtjänst AB',
    title: 'Nyproduktion i fjällmiljö',
    description: 'Komplett stomresning och nybyggnation på plats',
    objectPosition: 'center 46%',
  },
  {
    id: '1',
    image: images.gallery[0]?.url || '/gallery/gallery-1.jpg',
    alt: 'Garage i Obbola - Jönssons Byggtjänst AB',
    title: 'Garage i Obbola',
    description: 'Nybyggnation av garage i Obbola',
  },
  {
    id: '2',
    image: images.gallery[1]?.url || '/gallery/gallery-2.jpg',
    alt: 'Takbyte - Jönssons Byggtjänst AB',
    title: 'Takbyte',
    description: 'Renovering av tak och takbyte',
  },
  {
    id: '3',
    image: images.gallery[2]?.url || '/gallery/gallery-3.jpg',
    alt: 'Bastubygge - Jönssons Byggtjänst AB',
    title: 'Bastubygge',
    description: 'Vi har varit och byggt en bastu åt kund',
  },
  {
    id: '4',
    image: images.gallery[3]?.url || '/gallery/gallery-4.jpg',
    alt: 'Renovering av badrum - Jönssons Byggtjänst AB',
    title: 'Renovering av badrum',
    description: 'Badrum och helrenovering av våtrum',
  },
  {
    id: '5',
    image: images.gallery[4]?.url || '/gallery/gallery-5.jpg',
    alt: 'Farstukvist och Entré - Jönssons Byggtjänst AB',
    title: 'Farstukvist och Entré',
    description: 'Nybyggd farstukvist med snickarglädje och trätrappa',
  },
  {
    id: '6',
    image: images.gallery[5]?.url || '/gallery/gallery-6.jpg',
    alt: 'Utbyggnad i Borgafjäll - Jönssons Byggtjänst AB',
    title: 'Utbyggnad',
    description: 'Utbyggnad av fritidshus i Borgafjäll',
  },
];

export default function ProjectsGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const total = projects.length;

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
      if (e.key === 'ArrowRight') setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
    };

    window.addEventListener('keydown', handleKeyDown);
    const origOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = origOverflow;
    };
  }, [lightboxIndex, total]);

  return (
    <section
      id="projekt"
      style={{
        background: '#ffffff',
        padding: 'clamp(64px, 8vw, 100px) 0',
        position: 'relative',
        borderTop: '1px solid #e8e8e8',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 40px)',
        }}
      >
        {/* Split Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '24px',
          marginBottom: 'clamp(32px, 4vw, 44px)',
        }}>
          <div>
            <ScrollReveal animation="fade-right">
              <span style={{
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: '0.82rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '8px',
              }}>
                Referenser
              </span>
              <h2
                style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.2,
                }}
              >
                Ett urval av våra projekt
              </h2>
            </ScrollReveal>
          </div>

          <div style={{ maxWidth: '400px' }}>
            <ScrollReveal animation="fade-left" delay={100}>
              <p
                style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '0.96rem',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Se exempel på våra genomförda byggprojekt. Hovra för att pausa och klicka på en bild för att förstora.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Infinite Slow Auto-Scrolling Marquee Track */}
      <div className="marquee-wrapper">
        <div className="marquee-content">
          {/* First set of projects */}
          {projects.map((project, idx) => (
            <div
              key={`orig-${project.id}`}
              className="marquee-card"
              onClick={() => setLightboxIndex(idx)}
            >
              <div className="marquee-img-box">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="marquee-img"
                  style={project.objectPosition ? { objectPosition: project.objectPosition } : undefined}
                />
              </div>
              <div className="marquee-card-body">
                <h3 className="marquee-card-title">
                  {project.title}
                </h3>
                <p className="marquee-card-desc">
                  {project.description}
                </p>
              </div>
            </div>
          ))}

          {/* Duplicate set for seamless continuous loop */}
          {projects.map((project, idx) => (
            <div
              key={`dup-${project.id}`}
              className="marquee-card"
              onClick={() => setLightboxIndex(idx)}
            >
              <div className="marquee-img-box">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="marquee-img"
                  style={project.objectPosition ? { objectPosition: project.objectPosition } : undefined}
                />
              </div>
              <div className="marquee-card-body">
                <h3 className="marquee-card-title">
                  {project.title}
                </h3>
                <p className="marquee-card-desc">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <ScrollReveal animation="fade-up" delay={100}>
          <Button variant="primary" href="/offert" size="md">
            Begär offert för ditt projekt
          </Button>
        </ScrollReveal>
      </div>

      {/* Lightbox Modal via Portal */}
      {lightboxIndex !== null && typeof document !== 'undefined' && createPortal(
        <div
          className="ref-modal-backdrop"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="ref-modal-close"
            aria-label="Stäng"
          >
            <X size={24} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + total) % total));
            }}
            className="ref-modal-arrow prev"
            aria-label="Föregående bild"
          >
            <ChevronLeft size={30} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % total));
            }}
            className="ref-modal-arrow next"
            aria-label="Nästa bild"
          >
            <ChevronRight size={30} />
          </button>

          <div
            className="ref-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={projects[lightboxIndex].image}
              alt={projects[lightboxIndex].alt}
              className="ref-modal-img"
            />
            <div className="ref-modal-info">
              <h4 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                {projects[lightboxIndex].title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.75)' }}>
                {projects[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>{`
        .marquee-wrapper {
          width: 100%;
          overflow: hidden;
          padding: 10px 0 20px;
          position: relative;
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 5%,
            black 95%,
            transparent 100%
          );
        }

        .marquee-content {
          display: flex;
          gap: 24px;
          width: max-content;
          animation: marqueeScroll 90s linear infinite;
          will-change: transform;
        }

        .marquee-wrapper:hover .marquee-content {
          animation-play-state: paused;
        }

        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 12px));
          }
        }

        .marquee-card {
          width: clamp(300px, 32vw, 420px);
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #e8e8e8;
          cursor: pointer;
          flex-shrink: 0;
          display: flex;
          flex-direction: column;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .marquee-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);
          border-color: #d1d5db;
        }

        .marquee-img-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          background: #f1f5f9;
          overflow: hidden;
        }

        .marquee-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease;
        }

        .marquee-card:hover .marquee-img {
          transform: scale(1.03);
        }

        .marquee-card-body {
          padding: 18px 20px 22px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .marquee-card-title {
          color: var(--color-text-dark);
          font-weight: 700;
          font-size: 1.12rem;
          margin: 0 0 6px 0;
          line-height: 1.3;
          letter-spacing: -0.01em;
          transition: color 0.2s ease;
        }

        .marquee-card:hover .marquee-card-title {
          color: var(--color-primary);
        }

        .marquee-card-desc {
          color: var(--color-gray-600);
          font-size: 0.9rem;
          line-height: 1.55;
          margin: 0;
        }

        @media (max-width: 768px) {
          .marquee-content {
            animation: marqueeScrollMobile 58s linear infinite;
            gap: 16px;
          }
          .marquee-card {
            width: clamp(260px, 72vw, 320px);
          }
        }

        @media (max-width: 480px) {
          .marquee-content {
            animation: marqueeScrollSmall 52s linear infinite;
            gap: 14px;
          }
          .marquee-card {
            width: 78vw;
          }
        }

        @keyframes marqueeScrollMobile {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 8px));
          }
        }

        @keyframes marqueeScrollSmall {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 7px));
          }
        }

        /* Lightbox */
        .ref-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(10, 15, 29, 0.94);
          backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: modalFadeIn 0.25s ease-out;
        }

        .ref-modal-dialog {
          position: relative;
          max-width: 90vw;
          max-height: 88vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: modalZoomIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ref-modal-img {
          max-width: 90vw;
          max-height: 76vh;
          object-fit: contain;
          border-radius: 14px;
          box-shadow: 0 25px 60px -12px rgba(0, 0, 0, 0.7);
        }

        .ref-modal-info {
          margin-top: 14px;
          width: 100%;
          text-align: left;
        }

        .ref-modal-close {
          position: absolute;
          top: 24px;
          right: 24px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          border-radius: 50%;
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 10;
        }
        .ref-modal-close:hover {
          background: var(--color-primary);
          border-color: var(--color-primary);
          transform: rotate(90deg);
        }

        .ref-modal-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #ffffff;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 10;
        }
        .ref-modal-arrow:hover {
          background: var(--color-primary);
          border-color: var(--color-primary);
        }
        .ref-modal-arrow.prev {
          left: 24px;
        }
        .ref-modal-arrow.next {
          right: 24px;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalZoomIn {
          from { opacity: 0; transform: scale(0.94); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
