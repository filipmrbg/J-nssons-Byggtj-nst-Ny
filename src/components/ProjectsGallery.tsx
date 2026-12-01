import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import Button from './Button';
import images from '../data/images';

type FilterGroup = 'Alla' | 'Nybyggnation' | 'Tillbyggnad & Uterum' | 'Bastu & Snickeri' | 'Tak & Badrum';

interface ProjectItem {
  id: string;
  image: string;
  alt: string;
  title: string;
  description: string;
  category: string;
  filterGroup: Exclude<FilterGroup, 'Alla'>;
  objectPosition?: string;
}

const projects: ProjectItem[] = [
  {
    id: '7',
    image: images.gallery[6]?.url || '/gallery/gallery-7.jpg',
    alt: 'Nyproduktion av fritidshus - Jönssons Byggtjänst AB',
    title: 'Nyproduktion av fritidshus',
    description: 'Nybyggd trävilla med stora gavelpartier och stående träpanel',
    category: 'Nybyggnation',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 25%',
  },
  {
    id: '8',
    image: images.gallery[7]?.url || '/gallery/gallery-8.jpg',
    alt: 'Uterum och altan under tak - Jönssons Byggtjänst AB',
    title: 'Uterum & altan under tak',
    description: 'Nybyggt inglasat uterum och skyddad uteplats i klassisk stil',
    category: 'Uterum',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 42%',
  },
  {
    id: '10',
    image: images.gallery[9]?.url || '/gallery/gallery-10.jpg',
    alt: 'Bastu och relax - Jönssons Byggtjänst AB',
    title: 'Bastu & relax',
    description: 'Platsbyggd bastu med glasdörr, vedeldat aggregat och furupanel',
    category: 'Bastu',
    filterGroup: 'Bastu & Snickeri',
    objectPosition: 'center 55%',
  },
  {
    id: '11',
    image: images.gallery[10]?.url || '/gallery/gallery-11.jpg',
    alt: 'Stomresning och montage - Jönssons Byggtjänst AB',
    title: 'Stomresning & montage',
    description: 'Effektivt montage av stomme och takkonstruktion med kran',
    category: 'Montage',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 42%',
  },
  {
    id: '9',
    image: images.gallery[8]?.url || '/gallery/gallery-9.jpg',
    alt: 'Tillbyggnad med skjutpartier - Jönssons Byggtjänst AB',
    title: 'Tillbyggnad & uterum',
    description: 'Tillbyggnad med spröjsade fönster, skjutpartier och trätrall',
    category: 'Tillbyggnad',
    filterGroup: 'Tillbyggnad & Uterum',
    objectPosition: 'center 58%',
  },
  {
    id: '12',
    image: images.gallery[11]?.url || '/gallery/gallery-12.jpg',
    alt: 'Nyproduktion i fjällmiljö - Jönssons Byggtjänst AB',
    title: 'Nyproduktion i fjällmiljö',
    description: 'Komplett stomresning och nybyggnation på plats',
    category: 'Nybyggnation',
    filterGroup: 'Nybyggnation',
    objectPosition: 'center 46%',
  },
  {
    id: '1',
    image: images.gallery[0]?.url || '/gallery/gallery-1.jpg',
    alt: 'Garage i Obbola - Jönssons Byggtjänst AB',
    title: 'Garage i Obbola',
    description: 'Nybyggnation av garage i Obbola',
    category: 'Nybyggnation',
    filterGroup: 'Nybyggnation',
  },
  {
    id: '2',
    image: images.gallery[1]?.url || '/gallery/gallery-2.jpg',
    alt: 'Takbyte - Jönssons Byggtjänst AB',
    title: 'Takbyte',
    description: 'Renovering av tak och takbyte',
    category: 'Tak',
    filterGroup: 'Tak & Badrum',
  },
  {
    id: '3',
    image: images.gallery[2]?.url || '/gallery/gallery-3.jpg',
    alt: 'Bastubygge - Jönssons Byggtjänst AB',
    title: 'Bastubygge',
    description: 'Vi har varit och byggt en bastu åt kund',
    category: 'Bastu',
    filterGroup: 'Bastu & Snickeri',
  },
  {
    id: '4',
    image: images.gallery[3]?.url || '/gallery/gallery-4.jpg',
    alt: 'Renovering av badrum - Jönssons Byggtjänst AB',
    title: 'Renovering av badrum',
    description: 'Badrum och helrenovering av våtrum',
    category: 'Badrum',
    filterGroup: 'Tak & Badrum',
  },
  {
    id: '5',
    image: images.gallery[4]?.url || '/gallery/gallery-5.jpg',
    alt: 'Farstukvist och Entré - Jönssons Byggtjänst AB',
    title: 'Farstukvist och Entré',
    description: 'Nybyggd farstukvist med snickarglädje och trätrappa',
    category: 'Snickeri',
    filterGroup: 'Bastu & Snickeri',
  },
  {
    id: '6',
    image: images.gallery[5]?.url || '/gallery/gallery-6.jpg',
    alt: 'Utbyggnad i Borgafjäll - Jönssons Byggtjänst AB',
    title: 'Utbyggnad',
    description: 'Utbyggnad av fritidshus i Borgafjäll',
    category: 'Tillbyggnad',
    filterGroup: 'Tillbyggnad & Uterum',
  },
];

const filterGroups: FilterGroup[] = [
  'Alla',
  'Nybyggnation',
  'Tillbyggnad & Uterum',
  'Bastu & Snickeri',
  'Tak & Badrum',
];

export default function ProjectsGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterGroup>('Alla');

  const visibleProjects =
    activeFilter === 'Alla'
      ? projects
      : projects.filter((p) => p.filterGroup === activeFilter);

  const total = visibleProjects.length;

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
          marginBottom: '28px',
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

          <div style={{ maxWidth: '420px' }}>
            <ScrollReveal animation="fade-left" delay={100}>
              <p
                style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '0.96rem',
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                Se exempel på våra genomförda byggprojekt i Umeå och Västerbotten. Filtrera på kategori och klicka på en bild för att förstora.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Filter Pills */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          marginBottom: '32px',
        }}>
          {filterGroups.map((group) => {
            const isSelected = activeFilter === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => {
                  setActiveFilter(group);
                  setLightboxIndex(null);
                }}
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: isSelected ? '1px solid var(--color-primary)' : '1px solid #e2e8f0',
                  background: isSelected ? 'var(--color-primary)' : '#f8fafc',
                  color: isSelected ? '#ffffff' : '#334155',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  fontFamily: 'var(--font-family)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Static Responsive Project Grid */}
        <div className="projects-static-grid">
          {visibleProjects.map((project, idx) => (
            <div
              key={project.id}
              className="project-static-card"
              onClick={() => setLightboxIndex(idx)}
            >
              <div className="project-img-box">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="project-img"
                  style={project.objectPosition ? { objectPosition: project.objectPosition } : undefined}
                />
                <span className="project-cat-badge">{project.category}</span>
              </div>
              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '44px' }}>
          <ScrollReveal animation="fade-up" delay={100}>
            <Button variant="primary" href="/offert" size="md">
              Begär offert för ditt projekt
            </Button>
          </ScrollReveal>
        </div>
      </div>

      {/* Lightbox Modal via Portal */}
      {lightboxIndex !== null && visibleProjects[lightboxIndex] && typeof document !== 'undefined' && createPortal(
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
              src={visibleProjects[lightboxIndex].image}
              alt={visibleProjects[lightboxIndex].alt}
              className="ref-modal-img"
            />
            <div className="ref-modal-info">
              <span style={{
                display: 'inline-block',
                fontSize: '0.72rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#fca5a5',
                marginBottom: '4px',
              }}>
                {visibleProjects[lightboxIndex].category} • {lightboxIndex + 1} / {total}
              </span>
              <h4 style={{ margin: '0 0 4px 0', fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                {visibleProjects[lightboxIndex].title}
              </h4>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.75)' }}>
                {visibleProjects[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>{`
        .projects-static-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }

        .project-static-card {
          width: 100%;
          background: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #e8e8e8;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .project-static-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.08);
          border-color: #d1d5db;
        }

        .project-img-box {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 11;
          background: #f1f5f9;
          overflow: hidden;
        }

        .project-cat-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          background: rgba(15, 23, 42, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #ffffff;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          pointer-events: none;
        }

        .project-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          transition: transform 0.5s ease;
        }

        .project-static-card:hover .project-img {
          transform: scale(1.03);
        }

        .project-card-body {
          padding: 18px 20px 22px;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .project-card-title {
          color: var(--color-text-dark);
          font-weight: 700;
          font-size: 1.12rem;
          margin: 0 0 6px 0;
          line-height: 1.3;
          letter-spacing: -0.01em;
          transition: color 0.2s ease;
        }

        .project-static-card:hover .project-card-title {
          color: var(--color-primary);
        }

        .project-card-desc {
          color: var(--color-gray-600);
          font-size: 0.9rem;
          line-height: 1.55;
          margin: 0;
        }

        @media (max-width: 980px) {
          .projects-static-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 580px) {
          .projects-static-grid {
            grid-template-columns: 1fr;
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
