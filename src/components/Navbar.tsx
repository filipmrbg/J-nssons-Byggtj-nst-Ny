import { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ChevronDown, ChevronRight, MapPin, Clock, Mail, Instagram, Facebook } from 'lucide-react';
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
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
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
    document.body.style.overflow = '';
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
    document.body.style.overflow = '';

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
      <nav
        className={`navbar-el ${scrolled ? 'scrolled' : ''}`}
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
          background: scrolled ? 'rgba(26,31,46,0.97)' : 'rgba(26,31,46,0)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.3)' : 'none',
          transition: 'background 0.5s cubic-bezier(0.16, 1, 0.3, 1), padding 0.5s cubic-bezier(0.16, 1, 0.3, 1), backdrop-filter 0.5s cubic-bezier(0.16, 1, 0.3, 1), -webkit-backdrop-filter 0.5s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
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
            opacity: 1,
            transform: 'scale(1)',
            transformOrigin: 'left center',
            transition: 'opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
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

                  {/* Clean Dropdown */}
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
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <div className="phone-link-wrapper" style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px', marginRight: '6px' }}>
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

          {/* Phone icon — shown on mobile only */}
          <div className="mobile-phone-btn" style={{ position: 'relative', display: 'none' }}>
            <a
              href="tel:+46765785167"
              onClick={handleCallClick}
              aria-label="Ring 076-578 51 67"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'rgba(15, 23, 42, 0.55)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                cursor: 'pointer',
                flexShrink: 0,
                textDecoration: 'none',
              }}
            >
              <Phone size={18} />
            </a>
          </div>

          {/* Grounded Hamburger Trigger — shown on mobile only */}
          <button
            type="button"
            className="hamburger"
            onClick={() => setMobileOpen(true)}
            aria-label="Öppna meny"
            aria-expanded={mobileOpen}
            style={{
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(255, 255, 255, 0.22)',
              borderRadius: '10px',
              cursor: 'pointer',
              color: '#ffffff',
              display: 'none',
              alignItems: 'center',
              gap: '7px',
              height: '40px',
              padding: '0 13px',
              fontFamily: 'var(--font-family)',
              fontSize: '0.86rem',
              fontWeight: 600,
              letterSpacing: '0.01em',
            }}
          >
            <Menu size={19} strokeWidth={2.2} />
            <span>Meny</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1990,
          background: 'rgba(15, 23, 42, 0.62)',
          opacity: mobileOpen ? 1 : 0,
          pointerEvents: mobileOpen ? 'auto' : 'none',
          transition: 'opacity 0.28s ease',
        }}
      />

      {/* Mobile Architectural Right Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Huvudmeny"
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'min(88vw, 370px)',
          zIndex: 2000,
          background: '#ffffff',
          borderTop: '4px solid var(--color-primary)',
          boxShadow: '-12px 0 40px rgba(15, 23, 42, 0.28)',
          display: 'flex',
          flexDirection: 'column',
          transform: mobileOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: mobileOpen ? 'auto' : 'none',
          fontFamily: 'var(--font-family)',
        }}
      >
        {/* Drawer Header: Brand Logo + Close Button */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px 20px',
          borderBottom: '1px solid #e2e8f0',
          flexShrink: 0,
        }}>
          <Link
            to="/"
            onClick={handleLogoClick}
            style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <img
              src={images.logoDark?.url || '/logo-dark.png'}
              alt={images.logo.alt}
              style={{ height: '48px', width: 'auto', objectFit: 'contain', display: 'block' }}
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Stäng meny"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#f1f5f9',
              border: '1px solid #e2e8f0',
              color: '#0f172a',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <X size={20} strokeWidth={2.2} />
          </button>
        </div>

        {/* Scrollable Navigation Links */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '8px 0',
        }}>
          {navLinks.map((link) => {
            const active = isActive(link.href, location.pathname, activeSection);

            if (link.hasDropdown) {
              return (
                <div key={link.href} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', alignItems: 'stretch' }}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.href)}
                      style={{
                        flex: 1,
                        textAlign: 'left',
                        background: active ? '#fef2f2' : 'transparent',
                        border: 'none',
                        borderLeft: active ? '3px solid var(--color-primary)' : '3px solid transparent',
                        padding: '16px 20px',
                        color: active ? 'var(--color-primary)' : '#0f172a',
                        fontFamily: 'var(--font-family)',
                        fontSize: '1.05rem',
                        fontWeight: active ? 700 : 600,
                        cursor: 'pointer',
                      }}
                    >
                      {link.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      aria-label={mobileServicesOpen ? 'Dölj tjänster' : 'Visa tjänster'}
                      aria-expanded={mobileServicesOpen}
                      style={{
                        width: '54px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: active ? '#fef2f2' : 'transparent',
                        border: 'none',
                        borderLeft: '1px solid #f1f5f9',
                        color: '#475569',
                        cursor: 'pointer',
                      }}
                    >
                      <ChevronDown
                        size={18}
                        style={{
                          transform: mobileServicesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.22s ease',
                        }}
                      />
                    </button>
                  </div>

                  {/* Expanded Sub-Services */}
                  {mobileServicesOpen && (
                    <div style={{
                      background: '#f8fafc',
                      borderTop: '1px solid #f1f5f9',
                      padding: '6px 0',
                    }}>
                      {services.map((svc) => (
                        <button
                          key={svc.slug}
                          type="button"
                          onClick={() => handleNavClick(svc.href)}
                          style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '11px 20px 11px 32px',
                            background: 'none',
                            border: 'none',
                            color: '#334155',
                            fontFamily: 'var(--font-family)',
                            fontSize: '0.94rem',
                            fontWeight: 500,
                            textAlign: 'left',
                            cursor: 'pointer',
                          }}
                        >
                          <span>{svc.title}</span>
                          <ChevronRight size={15} color="#94a3b8" />
                        </button>
                      ))}
                    </div>
                  )}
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
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  textAlign: 'left',
                  background: active ? '#fef2f2' : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #f1f5f9',
                  borderLeft: active ? '3px solid var(--color-primary)' : '3px solid transparent',
                  padding: '16px 20px',
                  color: active ? 'var(--color-primary)' : '#0f172a',
                  fontFamily: 'var(--font-family)',
                  fontSize: '1.05rem',
                  fontWeight: active ? 700 : 600,
                  cursor: 'pointer',
                }}
              >
                <span>{link.label}</span>
                <ChevronRight size={17} color={active ? 'var(--color-primary)' : '#cbd5e1'} />
              </button>
            );
          })}
        </div>

        {/* Grounded Footer Block: CTA + Direct Contact Info */}
        <div style={{
          background: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          padding: '18px 20px calc(18px + env(safe-area-inset-bottom, 0px))',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          flexShrink: 0,
        }}>
          <Link
            to="/offert"
            onClick={() => setMobileOpen(false)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              padding: '13px 18px',
              background: 'var(--color-primary)',
              color: '#ffffff',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.96rem',
              fontWeight: 700,
              boxShadow: '0 4px 12px rgba(220, 38, 38, 0.25)',
            }}
          >
            Begär kostnadsfri offert
          </Link>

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
              width: '100%',
              padding: '12px 18px',
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              textDecoration: 'none',
              fontSize: '0.94rem',
              fontWeight: 700,
            }}
          >
            <Phone size={16} color="var(--color-primary)" />
            <span>Ring 076-578 51 67</span>
          </a>

          {/* Practical Business Details */}
          <div style={{
            marginTop: '6px',
            paddingTop: '12px',
            borderTop: '1px solid #e2e8f0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '12px',
          }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.8rem', color: '#475569' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={13} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <span>Sjöråvägen 2D, 907 54 Umeå</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={13} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <span>Mån-Fre 07:00-16:00</span>
              </div>
              <a
                href="mailto:alexander@Jbyggtjanst.se"
                style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#475569', textDecoration: 'none' }}
              >
                <Mail size={13} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                <span>alexander@Jbyggtjanst.se</span>
              </a>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
              <a
                href="https://www.instagram.com/jbyggtjanst_ab/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://www.facebook.com/p/J%C3%B6nssons-Byggtj%C3%A4nst-AB-61576290460539/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '8px',
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  color: '#334155',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>
        </div>
      </aside>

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
          nav.navbar-el { padding: 14px 16px !important; }
          nav.navbar-el.scrolled { padding: 10px 16px !important; }
          .mobile-phone-btn { display: flex !important; align-items: center; }
          .nav-logo {
            height: 60px;
            padding: 0;
          }
          .nav-logo.scrolled {
            height: 48px;
            padding: 0;
          }
        }
        @media (min-width: 769px) {
          .offert-short { display: none; }
          .offert-full { display: inline; }
        }
      `}</style>
    </>
  );
}
