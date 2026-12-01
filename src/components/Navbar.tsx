import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown } from 'lucide-react';
import images from '../data/images';
import services from '../data/services';
import { useCallModal } from '../context/CallModalContext';

const navLinks = [
  { label: 'Hem', href: '/' },
  { label: 'Tjänster', href: '/tjanster', hasDropdown: true },
  { label: 'Projekt', href: '/#projekt' },
  { label: 'Om oss', href: '/om-oss' },
  { label: 'Kontakt', href: '/kontakt' },
];

function isActive(href: string, pathname: string, activeSection: string | null): boolean {
  if (href.startsWith('/#')) {
    const id = href.slice(2);
    return activeSection === id;
  }
  if (href === '/') return pathname === '/' && activeSection === null;
  return pathname.startsWith(href);
}

export default function Navbar() {
  const { handleCallClick } = useCallModal();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);

      if (location.pathname !== '/') {
        setActiveSection(null);
        return;
      }

      const sections = navLinks
        .filter(l => l.href.startsWith('/#'))
        .map(l => l.href.slice(2));

      let found: string | null = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom > 120) {
          found = id;
          break;
        }
      }
      setActiveSection(found);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsServicesOpen(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false);
    }, 150);
  };

  function handleLogoClick(e: React.MouseEvent) {
    setMobileOpen(false);
    setIsServicesOpen(false);
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }

  function handleNavClick(href: string) {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setIsServicesOpen(false);

    if (href.includes('#')) {
      const [path, hashId] = href.split('#');
      const targetPath = path === '' ? '/' : path;

      if (location.pathname === targetPath) {
        const el = document.getElementById(hashId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
          window.history.pushState(null, '', `${targetPath === '/' ? '' : targetPath}#${hashId}`);
          setActiveSection(hashId);
        }
      } else {
        navigate(`${targetPath}#${hashId}`, { state: { scrollTo: hashId } });
      }
    } else {
      navigate(href);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }

  return (
    <>
      {/* Smooth fading backdrop when mobile dropdown is open */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: 'rgba(0, 0, 0, 0.5)',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          transition: 'opacity 0.24s ease',
        }}
      />

      <nav
        className={`navbar-el ${scrolled ? 'scrolled' : ''} ${mobileOpen ? 'menu-open' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: scrolled
            ? '12px clamp(20px, 4vw, 40px)'
            : '24px clamp(20px, 4vw, 40px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: mobileOpen
            ? '#161b26'
            : scrolled
              ? 'rgba(26,31,46,0.97)'
              : 'rgba(26,31,46,0)',
          backdropFilter: scrolled && !mobileOpen ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled && !mobileOpen ? 'blur(12px)' : 'none',
          boxShadow: scrolled || mobileOpen ? '0 2px 24px rgba(0,0,0,0.3)' : 'none',
          transition: 'background 0.25s ease, padding 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={handleLogoClick}
          style={{
            textDecoration: 'none',
            flexShrink: 0,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <img
            src={images.logo.url}
            alt={images.logo.alt}
            className={`nav-logo ${scrolled ? 'scrolled' : ''}`}
          />
        </Link>

        {/* Center nav pill — hidden on mobile */}
        <div className="nav-pill" style={{
          position: 'absolute',
          left: '50%',
          transform: 'translateX(-50%)',
          borderRadius: 'var(--border-radius-pill)',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
          padding: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '2px',
        }}>
          {navLinks.map(link => {
            const active = isActive(link.href, location.pathname, activeSection);

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="nav-dropdown-wrapper"
                  style={{ position: 'relative' }}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => handleNavClick(link.href)}
                    style={{
                      background: active || isServicesOpen ? 'rgba(255,255,255,0.1)' : 'none',
                      border: 'none',
                      cursor: 'pointer',
                      color: active || isServicesOpen ? 'var(--color-primary)' : 'var(--color-white)',
                      fontFamily: 'var(--font-family)',
                      fontSize: '0.9rem',
                      fontWeight: active || isServicesOpen ? 600 : 400,
                      padding: '10px 18px',
                      borderRadius: 'var(--border-radius-pill)',
                      transition: 'background 0.2s ease, color 0.2s ease',
                      whiteSpace: 'nowrap',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                    }}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      size={13}
                      style={{
                        transform: isServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s ease',
                        opacity: 0.8,
                      }}
                    />
                  </button>

                  {/* Desktop Dropdown */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 'calc(100% + 10px)',
                      left: '50%',
                      transform: isServicesOpen
                        ? 'translateX(-50%) translateY(0)'
                        : 'translateX(-50%) translateY(-6px)',
                      opacity: isServicesOpen ? 1 : 0,
                      pointerEvents: isServicesOpen ? 'auto' : 'none',
                      transition: 'opacity 0.18s ease, transform 0.18s ease',
                      zIndex: 1100,
                      minWidth: '180px',
                      background: 'rgba(24, 29, 42, 0.96)',
                      backdropFilter: 'blur(16px)',
                      WebkitBackdropFilter: 'blur(16px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '14px',
                      boxShadow: '0 12px 32px rgba(0, 0, 0, 0.4)',
                      padding: '6px',
                    }}
                  >
                    {services.map(svc => (
                      <button
                        key={svc.slug}
                        onClick={() => handleNavClick(svc.href)}
                        style={{
                          width: '100%',
                          display: 'block',
                          textAlign: 'left',
                          padding: '9px 14px',
                          borderRadius: '8px',
                          background: 'none',
                          border: 'none',
                          color: '#ffffff',
                          fontFamily: 'var(--font-family)',
                          fontSize: '0.88rem',
                          fontWeight: 500,
                          cursor: 'pointer',
                          transition: 'background 0.15s ease, color 0.15s ease',
                          whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={e => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.background = 'rgba(255, 255, 255, 0.08)';
                          el.style.color = 'var(--color-primary)';
                        }}
                        onMouseLeave={e => {
                          const el = e.currentTarget as HTMLElement;
                          el.style.background = 'none';
                          el.style.color = '#ffffff';
                        }}
                      >
                        {svc.title}
                      </button>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: active ? 'rgba(255,255,255,0.1)' : 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: active ? 'var(--color-primary)' : 'var(--color-white)',
                  fontFamily: 'var(--font-family)',
                  fontSize: '0.9rem',
                  fontWeight: active ? 600 : 400,
                  padding: '10px 20px',
                  borderRadius: 'var(--border-radius-pill)',
                  transition: 'background 0.2s ease, color 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.07)';
                }}
                onMouseLeave={e => {
                  if (!active) (e.currentTarget as HTMLElement).style.background = 'none';
                }}
              >
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>
          <div className="phone-link-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px', marginRight: '4px' }}>
            <a
              href="tel:+46765785167"
              onClick={handleCallClick}
              className="phone-link"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                color: 'var(--color-white)',
                textDecoration: 'none',
                fontFamily: 'var(--font-family)',
                fontSize: '0.85rem',
                fontWeight: 500,
                transition: 'color 0.2s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-white)')}
            >
              <Phone size={14} color="var(--color-primary)" />
              <span>076-578 51 67</span>
            </a>
          </div>

          <Link
            to="/offert"
            className="offert-btn"
            style={{
              background: 'var(--color-primary)',
              color: '#ffffff',
              fontFamily: 'var(--font-family)',
              fontWeight: 700,
              borderRadius: 'var(--border-radius-pill)',
              padding: '12px 26px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
              display: 'inline-block',
              cursor: 'pointer',
              boxShadow: '0 4px 16px rgba(220, 38, 38, 0.35)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'var(--color-primary-hover)';
              el.style.transform = 'translateY(-2px)';
              el.style.boxShadow = '0 8px 24px rgba(220, 38, 38, 0.5)';
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'var(--color-primary)';
              el.style.transform = 'translateY(0)';
              el.style.boxShadow = '0 4px 16px rgba(220, 38, 38, 0.35)';
            }}
          >
            <span className="offert-full">Begär offert</span>
            <span className="offert-short">Offert</span>
          </Link>

          {/* Mobile Phone Icon */}
          <div className="mobile-phone-btn" style={{ position: 'relative', display: 'none' }}>
            <a
              href="tel:+46765785167"
              onClick={handleCallClick}
              aria-label="Ring 076-578 51 67"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#ffffff',
                textDecoration: 'none',
              }}
            >
              <Phone size={17} />
            </a>
          </div>

          {/* Standard Clean Hamburger Button — mobile only */}
          <button
            type="button"
            className="hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Stäng meny' : 'Öppna meny'}
            aria-expanded={mobileOpen}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#ffffff',
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              lineHeight: 0,
            }}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Clean Top-Dropdown Mobile Menu (GPU-accelerated smooth reveal) */}
        <div
          className="mobile-dropdown-panel"
          aria-hidden={!mobileOpen}
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: '#161b26',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 44px rgba(0, 0, 0, 0.48)',
            maxHeight: 'calc(100vh - 72px)',
            overflowY: 'auto',
            opacity: mobileOpen ? 1 : 0,
            transform: mobileOpen ? 'translate3d(0, 0, 0)' : 'translate3d(0, -10px, 0)',
            visibility: mobileOpen ? 'visible' : 'hidden',
            pointerEvents: mobileOpen ? 'auto' : 'none',
            willChange: 'transform, opacity',
            transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, visibility 0.24s ease',
          }}
        >
          <div style={{ padding: '8px 20px 22px' }}>
            {navLinks.map((link) => {
              const active = isActive(link.href, location.pathname, activeSection);

              if (link.hasDropdown) {
                return (
                  <div key={link.href} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(link.href)}
                        style={{
                          flex: 1,
                          textAlign: 'left',
                          background: 'none',
                          border: 'none',
                          padding: '15px 4px',
                          color: active ? 'var(--color-primary)' : '#ffffff',
                          fontFamily: 'var(--font-family)',
                          fontSize: '1.14rem',
                          fontWeight: active ? 800 : 700,
                          letterSpacing: '-0.01em',
                          cursor: 'pointer',
                        }}
                      >
                        {link.label}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        aria-label={mobileServicesOpen ? 'Dölj tjänster' : 'Visa tjänster'}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '10px 8px',
                          color: 'rgba(255, 255, 255, 0.8)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <ChevronDown
                          size={20}
                          strokeWidth={2.4}
                          style={{
                            transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.2s ease',
                          }}
                        />
                      </button>
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateRows: mobileServicesOpen ? '1fr' : '0fr',
                      transition: 'grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}>
                      <div style={{ overflow: 'hidden' }}>
                        <div style={{
                          marginBottom: '12px',
                          marginLeft: '6px',
                          paddingLeft: '14px',
                          borderLeft: '2px solid rgba(220, 38, 38, 0.65)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                        }}>
                          {services.map((svc) => (
                            <button
                              key={svc.slug}
                              type="button"
                              onClick={() => handleNavClick(svc.href)}
                              style={{
                                background: 'none',
                                border: 'none',
                                padding: '9px 4px',
                                textAlign: 'left',
                                color: 'rgba(255, 255, 255, 0.84)',
                                fontFamily: 'var(--font-family)',
                                fontSize: '0.96rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                              }}
                            >
                              {svc.title}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '15px 4px',
                    color: active ? 'var(--color-primary)' : '#ffffff',
                    fontFamily: 'var(--font-family)',
                    fontSize: '1.14rem',
                    fontWeight: active ? 800 : 700,
                    letterSpacing: '-0.01em',
                    cursor: 'pointer',
                    display: 'block',
                  }}
                >
                  {link.label}
                </button>
              );
            })}

            <div style={{
              marginTop: '20px',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
            }}>
              <a
                href="tel:+46765785167"
                onClick={(e) => {
                  setMobileOpen(false);
                  handleCallClick(e);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-family)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  padding: '14px 12px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                }}
              >
                <Phone size={16} color="var(--color-primary)" />
                <span>Ring oss</span>
              </a>

              <Link
                to="/offert"
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--color-primary)',
                  color: '#ffffff',
                  fontFamily: 'var(--font-family)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  padding: '14px 12px',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
                }}
              >
                Begär offert
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        .nav-dropdown-wrapper::after {
          content: '';
          position: absolute;
          top: 100%;
          left: -15px;
          right: -15px;
          height: 15px;
        }
        .nav-logo {
          height: 88px;
          max-height: 14vh;
          width: auto;
          display: block;
          object-fit: contain;
          background-color: transparent;
          padding: 0;
          border-radius: 0;
          box-shadow: none;
          filter: drop-shadow(0 2px 10px rgba(0, 0, 0, 0.45));
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .nav-logo.scrolled {
          height: 68px;
          background-color: transparent;
          padding: 0;
          border-radius: 0;
          box-shadow: none;
        }
        @media (max-width: 1024px) {
          .phone-link { display: none !important; }
        }
        @media (max-width: 768px) {
          .nav-pill { display: none !important; }
          .hamburger { display: inline-flex !important; }
          .offert-btn { display: none !important; }
          nav.navbar-el { padding: 14px 18px !important; }
          nav.navbar-el.scrolled,
          nav.navbar-el.menu-open { padding: 12px 18px !important; }
          .mobile-phone-btn { display: flex !important; align-items: center; }
          .nav-logo {
            height: 58px;
            padding: 0;
          }
          .nav-logo.scrolled {
            height: 48px;
            padding: 0;
          }
        }
        @media (min-width: 769px) {
          .mobile-dropdown-panel { display: none !important; }
          .offert-short { display: none; }
          .offert-full { display: inline; }
        }
      `}</style>
    </>
  );
}
