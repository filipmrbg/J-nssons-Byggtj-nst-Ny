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
    <footer
      className="site-footer"
      style={{
        background: 'var(--color-white)',
        borderTop: '1px solid #e2e8f0',
        fontFamily: 'var(--font-family)',
      }}
    >
      <div style={{ maxWidth: 'var(--container-max)', margin: '0 auto', padding: 'clamp(48px, 6vw, 72px) clamp(20px, 5vw, 40px) 0' }}>
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-col-brand">
            <div style={{ marginBottom: '18px' }}>
              <Link to="/" onClick={handleLogoClick} style={{ textDecoration: 'none', display: 'inline-block', cursor: 'pointer' }}>
                <img
                  src={images.logoDark?.url || '/logo-dark.png'}
                  alt={images.logoDark?.alt || images.logo.alt}
                  style={{
                    height: '66px',
                    width: 'auto',
                    display: 'block',
                    objectFit: 'contain',
                  }}
                />
              </Link>
            </div>
            <p style={{ color: 'var(--color-gray-600)', fontSize: '0.9rem', lineHeight: 1.65, margin: '0 0 18px 0', maxWidth: '340px' }}>
              Jönssons Byggtjänst AB drivs av Alexander Jönsson. Nyproduktion, renovering, montage och betongarbeten i Umeå och Västerbotten.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              {socialIcons.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="footer-social-btn"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Tjänster */}
          <div className="footer-col-services">
            <h3 className="footer-heading">Tjänster</h3>
            <ul className="footer-link-list">
              {serviceLinks.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Navigera */}
          <div className="footer-col-nav">
            <h3 className="footer-heading">Navigera</h3>
            <ul className="footer-link-list">
              {navigationLinks.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="footer-col-contact">
            <h3 className="footer-heading">Kontaktuppgifter</h3>
            <div className="footer-contact-list">
              <a href="mailto:alexander@Jbyggtjanst.se" className="footer-contact-item">
                <span className="footer-contact-icon">
                  <Mail size={16} strokeWidth={2} />
                </span>
                <span>alexander@Jbyggtjanst.se</span>
              </a>

              <a
                href="tel:+46765785167"
                onClick={handleCallClick}
                className="footer-contact-item"
              >
                <span className="footer-contact-icon">
                  <Phone size={16} strokeWidth={2} />
                </span>
                <span>076-578 51 67</span>
              </a>

              <div className="footer-contact-static">
                <span className="footer-contact-icon">
                  <MapPin size={16} strokeWidth={2} />
                </span>
                <span>Stenhuggaregatan 4B, 913 35 Holmsund</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span>© 2026 Jönssons Byggtjänst AB</span>
          <span className="footer-bottom-meta">Org.nr: 559529-6608 • Stenhuggaregatan 4B, 913 35 Holmsund</span>
        </div>
      </div>

      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1.45fr 1fr 0.8fr 1.2fr;
          gap: 40px;
          align-items: start;
          text-align: left;
        }
        .footer-heading {
          font-weight: 700;
          color: var(--color-text-dark);
          font-size: 0.96rem;
          margin: 0 0 16px 0;
          letter-spacing: -0.01em;
        }
        .footer-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .footer-link {
          color: var(--color-gray-600);
          text-decoration: none;
          font-size: 0.92rem;
          line-height: 1.4;
          display: inline-block;
          transition: color 0.2s ease;
        }
        .footer-link:hover {
          color: var(--color-primary);
        }
        .footer-social-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gray-600);
          text-decoration: none;
          transition: color 0.2s ease, border-color 0.2s ease;
        }
        .footer-social-btn:hover {
          color: var(--color-primary);
          border-color: var(--color-primary);
        }
        .footer-contact-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
          font-size: 0.92rem;
        }
        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-gray-600) !important;
          text-decoration: none;
          transition: color 0.2s ease, transform 0.2s ease;
          cursor: pointer;
          line-height: 1.4;
        }
        .footer-contact-item:hover {
          color: var(--color-primary) !important;
          transform: translate3d(3px, 0, 0);
        }
        .footer-contact-static {
          display: flex;
          align-items: center;
          gap: 10px;
          color: var(--color-gray-600);
          line-height: 1.4;
        }
        .footer-contact-icon {
          color: var(--color-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 18px;
          flex-shrink: 0;
        }
        .footer-bottom {
          border-top: 1px solid #e2e8f0;
          padding: 20px 0 24px;
          margin-top: 44px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px 20px;
          color: var(--color-gray-600);
          font-size: 0.84rem;
        }
        .footer-bottom-meta {
          color: #64748b;
        }
        @media (max-width: 980px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 36px 32px;
          }
        }
        @media (max-width: 768px) {
          .site-footer {
            padding-bottom: 84px;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 32px 24px;
          }
          .footer-col-brand,
          .footer-col-contact {
            grid-column: 1 / -1;
          }
          .footer-col-contact {
            padding-top: 24px;
            border-top: 1px solid #f1f5f9;
          }
          .footer-contact-item:hover {
            transform: none;
          }
          .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            margin-top: 32px;
            gap: 4px;
          }
        }
      `}</style>
    </footer>
  );
}
