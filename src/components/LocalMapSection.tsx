import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import { useCallModal } from '../context/CallModalContext';

interface LocalMapSectionProps {
  heading?: string;
  subheading?: string;
  background?: string;
}

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

const serviceAreas = [
  'Umeå',
  'Holmsund',
  'Obbola',
  'Sävar',
  'Vännäs',
  'Hörnefors',
  'Nordmaling',
  'Borgafjäll',
];

export default function LocalMapSection({
  heading = 'Vår utgångspunkt i Umeå och områden vi betjänar',
  subheading = 'Jönssons Byggtjänst AB utgår från Sjöråvägen 2D i Umeå och utför nybyggnation, renovering, tillbyggnad, montage och betongarbeten i hela Västerbotten.',
  background = '#ffffff',
}: LocalMapSectionProps) {
  const { handleCallClick } = useCallModal();

  return (
    <section
      id="omraden"
      style={{
        background,
        padding: 'clamp(64px, 8vw, 96px) 0',
        borderTop: '1px solid #e2e8f0',
      }}
    >
      <div style={container}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 44px auto' }}>
          <span
            style={{
              color: 'var(--color-primary)',
              fontWeight: 700,
              fontSize: '0.82rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '10px',
            }}
          >
            Lokal närvaro i Västerbotten
          </span>
          <h2
            style={{
              color: 'var(--color-text-dark)',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3.2vw, 2.45rem)',
              margin: '0 0 12px 0',
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              color: 'var(--color-gray-600)',
              fontSize: '1rem',
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            {subheading}
          </p>
        </div>

        {/* Two-column NAP + Google Map Embed */}
        <div
          className="local-map-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(280px, 400px) 1fr',
            gap: '32px',
            alignItems: 'stretch',
          }}
        >
          {/* NAP Card */}
          <div
            style={{
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '20px',
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <h3 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>
                Jönssons Byggtjänst AB
              </h3>
              <p style={{ margin: '0 0 22px 0', fontSize: '0.9rem', color: '#64748B' }}>
                Byggfirma i Umeå • Org.nr: 559529-6608
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <MapPin size={19} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>Adress</div>
                    <div style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.5 }}>
                      Sjöråvägen 2D
                      <br />
                      907 54 Umeå
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Phone size={19} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>Telefon</div>
                    <a
                      href="tel:+46765785167"
                      onClick={handleCallClick}
                      style={{
                        fontSize: '0.95rem',
                        color: '#0F172A',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      076-578 51 67
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Mail size={19} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>E-post</div>
                    <a
                      href="mailto:alexander@Jbyggtjanst.se"
                      style={{
                        fontSize: '0.95rem',
                        color: '#334155',
                        textDecoration: 'none',
                      }}
                    >
                      alexander@Jbyggtjanst.se
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <Clock size={19} style={{ color: 'var(--color-primary)', marginTop: '2px', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#0F172A' }}>Öppettider</div>
                    <div style={{ fontSize: '0.95rem', color: '#334155' }}>
                      Måndag till fredag 07:00 till 17:00
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=J%C3%B6nssons+Byggtj%C3%A4nst+AB+Sj%C3%B6r%C3%A5v%C3%A4gen+2D+907+54+Ume%C3%A5"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '12px 18px',
                borderRadius: '12px',
                background: '#0F172A',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-primary)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#0F172A';
              }}
            >
              Öppna i Google Maps <ExternalLink size={15} />
            </a>
          </div>

          {/* Embedded Google Map */}
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid #e2e8f0',
              minHeight: '360px',
              boxShadow: '0 8px 28px rgba(15, 23, 42, 0.06)',
              background: '#f1f5f9',
            }}
          >
            <iframe
              title="Karta över Jönssons Byggtjänst AB på Sjöråvägen 2D i Umeå"
              src="https://maps.google.com/maps?q=Sj%C3%B6r%C3%A5v%C3%A4gen%202D%2C%20907%2054%20Ume%C3%A5&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block', minHeight: '360px' }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Service Areas Strip */}
        <div
          style={{
            marginTop: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {serviceAreas.map((area) => (
            <span
              key={area}
              style={{
                background: '#f8fafc',
                border: '1px solid #e2e8f0',
                color: '#334155',
                padding: '7px 15px',
                borderRadius: '999px',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              Byggfirma {area}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .local-map-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
