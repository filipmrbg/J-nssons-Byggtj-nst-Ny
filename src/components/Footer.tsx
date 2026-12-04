import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import images from '../data/images';
import { useCallModal } from '../context/CallModalContext';

const serviceLinks = [
  { label: 'Nybyggnation', href: '/tjanster#nybyggnation' },
  { label: 'Renovering', href: '/tjanster#renovering' },
  { label: 'Montage & Tillbyggnad', href: '/tjanster#tillbyggnad' },
  { label: 'Betong & Totalentreprenad', href: '/tjanster#totalentreprenad' },
];

const navigationLinks = [
  { label: 'Hem', href: '/' },
  { label: 'Våra projekt', href: '/projekt' },
  { label: 'Om oss', href: '/om-oss' },
  { label: 'Kontakt', href: '/kontakt' },
  { label: 'Begär offert', href: '/offert' },
];

const socialIcons = [
  { Icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/jbyggtjanst_ab/' },
  { Icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/p/J%C3%B6nssons-Byggtj%C3%A4nst-AB-61576290460539/' },
];

export default function Footer() {
  const { handleCallClick } = useCallModal();
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogoClick(e: React.MouseEvent) {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }

  return (
    <footer style={{ background: 'var(--color-white)', fontFamily: 'var(--font-family)' }}>
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: '80px clamp(20px, 5vw, 40px) 0' }}>
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr 0.85fr 1.15fr',
          gap: '40px',
        }}>
          {/* Column 1: Brand */}
          <div>
            <div style={{ marginBottom: '20px' }}>
              <Link to="/" onClick={handleLogoClick} style={{ textDecoration: 'none', display: 'inline-block', cursor: 'pointer' }}>
                <img
                  src={images.logoDark?.url || '/logo-dark.png'}
                  alt={images.logoDark?.alt || images.logo.alt}
                  style={{
                    height: '72px',
                    width: 'auto',
                    display: 'block',
                    objectFit: 'contain',
                    borderRadius: '8px',
                  }}
                />
              </Link>
            </div>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9rem', lineHeight: 1.7, margin: '0 0 20px 0' }}>
              Jönssons Byggtjänst AB drivs av Alexander Jönsson. Vi utför nyproduktion, renovering, montage och betongarbeten i Umeå och Västerbotten med högsta kvalitet och yrkesstolthet.
            </p>
            <div className="footer-socials" style={{ display: 'flex', gap: '12px' }}>
              {socialIcons.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: '1px solid #e5e7eb',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-gray-600)',
                    transition: 'color 0.2s ease, border-color 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--color-primary)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-primary)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.color = 'var(--color-gray-600)';
                    (e.currentTarget as HTMLElement).style.borderColor = '#e5e7eb';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Tjänster */}
          <div>
            <h3 style={{ fontWeight: 700, color: 'var(--color-text-dark)', fontSize: '1rem', margin: '0 0 18px 0' }}>
              Tjänster
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {serviceLinks.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    style={{
                      color: 'var(--color-gray-600)',
                      textDecoration: 'none',
                      lineHeight: '2.2',
                      fontSize: '0.94rem',
                      display: 'inline-block',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-gray-600)')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigera */}
          <div>
            <h3 style={{ fontWeight: 700, color: 'var(--color-text-dark)', fontSize: '1rem', margin: '0 0 18px 0' }}>
              Navigera
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {navigationLinks.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    style={{
                      color: 'var(--color-gray-600)',
                      textDecoration: 'none',
                      lineHeight: '2.2',
                      fontSize: '0.94rem',
                      display: 'inline-block',
                      transition: 'color 0.2s ease',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-gray-600)')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 style={{ fontWeight: 700, color: 'var(--color-text-dark)', fontSize: '1rem', margin: '0 0 18px 0' }}>
              Kontaktuppgifter
            </h3>
            <div className="footer-contact-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.94rem' }}>
              <a
                href="mailto:alexander@Jbyggtjanst.se"
                className="footer-contact-item"
              >
                <div className="footer-contact-icon">
                  <Mail size={16} strokeWidth={2} />
                </div>
                <span>alexander@Jbyggtjanst.se</span>
              </a>

              <a
                href="tel:+46765785167"
                onClick={handleCallClick}
                className="footer-contact-item"
              >
                <div className="footer-contact-icon">
                  <Phone size={16} strokeWidth={2} />
                </div>
                <span>076-578 51 67</span>
              </a>

              <div className="footer-contact-static">
                <div className="footer-contact-icon">
                  <MapPin size={16} strokeWidth={2} />
                </div>
                <span>Stenhuggaregatan 4B, 913 35 Holmsund</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="footer-bottom"
          style={{
            borderTop: '1px solid #e5e7eb',
            paddingTop: '20px',
            marginTop: '44px',
            paddingBottom: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--color-gray-600)', fontSize: '0.875rem', flexWrap: 'wrap' }}>
            <span>© 2026 Jönssons Byggtjänst AB • Org.nr: 559529-6608 • Stenhuggaregatan 4B, 913 35 Holmsund</span>
          </div>
        </div>
      </div>

      <style>{`
        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-gray-600) !important;
          text-decoration: none;
          transition: all 0.2s ease;
          padding: 2px 0;
          cursor: pointer;
        }
        .footer-contact-item:hover {
          color: var(--color-primary) !important;
          transform: translate3d(3px, 0, 0);
        }
        .footer-contact-icon {
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .footer-contact-static {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-gray-600);
          padding: 2px 0;
        }
        @media (max-width: 980px) {
          .footer-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 36px !important; }
        }
        @media (max-width: 768px) {
          footer {
            padding-bottom: 84px;
          }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; text-align: center; }
          .footer-socials { justify-content: center; }
          .footer-bottom { flex-direction: column; align-items: center !important; text-align: center; }
          .footer-contact-list {
            display: inline-flex !important;
            margin: 0 auto;
            align-items: flex-start;
            text-align: left;
          }
          .footer-contact-static, .footer-contact-item {
            justify-content: flex-start;
          }
          .footer-contact-item:hover {
            transform: none;
          }
        }
      `}</style>
    </footer>
  );
}
