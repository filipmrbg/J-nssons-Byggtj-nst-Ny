import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  Phone,
  MapPin,
  Hammer,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import Button from '../components/Button';
import CTABanner from '../components/CTABanner';
import ReviewCard from '../components/ReviewCard';
import SocialBanner from '../components/SocialBanner';
import ProjectsGallery from '../components/ProjectsGallery';
import FAQAccordion from '../components/FAQAccordion';
import LocalMapSection from '../components/LocalMapSection';
import { ServiceIcon } from '../components/ServiceIcons';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCallModal } from '../context/CallModalContext';
import services, { ServiceItem } from '../data/services';
import images from '../data/images';

const container: React.CSSProperties = {
  maxWidth: 'var(--container-max)',
  margin: '0 auto',
  padding: '0 clamp(20px, 5vw, 40px)',
};

const homeFaqItems = [
  {
    question: 'Kostar det något att få en offert från Jönssons Byggtjänst AB?',
    answer: 'Nej, vi erbjuder alltid kostnadsfria offerter, platsbesök och rådgivning helt utan förbindelser i Umeå och Västerbotten.',
  },
  {
    question: 'Hur fungerar ROT-avdraget när jag anlitar er byggfirma i Umeå?',
    answer: 'Som privatperson har du rätt till 30 % ROT-avdrag på arbetskostnaden upp till 50 000 kr per person och år. Vi sköter all administration direkt med Skatteverket och drar av beloppet på fakturan.',
  },
  {
    question: 'Vilka områden utgår ni ifrån och arbetar i?',
    answer: 'Jönssons Byggtjänst AB har sin bas på Sjöråvägen 2D i Umeå och utför byggprojekt i hela Umeå kommun samt Holmsund, Obbola, Sävar, Vännäs, Hörnefors, Nordmaling och övriga Västerbotten, inklusive fjällstugor i bland annat Borgafjäll.',
  },
  {
    question: 'Lämnar ni garanti på utfört byggarbete?',
    answer: 'Ja, vi arbetar alltid enligt gällande svenska branschregler och lämnar fullständiga garantier på både utfört hantverk och material.',
  },
  {
    question: 'Hjälper ni till med både små snickerijobb och större nybyggnationer?',
    answer: 'Ja, vi åtar oss allt från mindre renoveringar, altaner, bastubyggen och fönsterbyten till större tillbyggnader, garage och nyckelfärdiga lösvirkeshus.',
  },
  {
    question: 'Utför ni betongarbeten och platta på mark?',
    answer: 'Ja, vi utför betonggjutning, armering och platta på mark för villor, fritidshus, garage och tillbyggnader i Umeå med omnejd.',
  },
  {
    question: 'Vad innebär totalentreprenad hos Jönssons Byggtjänst AB?',
    answer: 'Vid totalentreprenad har du Alexander Jönsson som en enda kontaktperson genom hela bygget. Vi samordnar snickare, elektriker, rörmokare, plattsättare och betongarbetare med tydlig tidsplan.',
  },
  {
    question: 'Hjälper ni till med bygglov och ritningar inför nybyggnation eller tillbyggnad?',
    answer: 'Ja, vi hjälper dig med rådgivning och underlag för bygglov eller bygganmälan till kommunen så att projektet får rätt förutsättningar från start.',
  },
  {
    question: 'Hur snabbt får jag svar och offert på mitt projekt?',
    answer: 'Vi återkopplar normalt inom 24 timmar efter att du kontaktat oss och lämnar en tydlig, specificerad offert inom 1 till 3 arbetsdagar efter genomgång eller platsbesök.',
  },
  {
    question: 'Hur går byggprocessen till från första kontakt till färdigt resultat?',
    answer: 'Vi inleder med ett samtal och ett kostnadsfritt platsbesök, tar fram en tydlig offert och tidsplan, och genomför sedan arbetet med löpande avstämningar fram till godkänd slutbesiktning.',
  },
];

export default function Home() {
  usePageTitle(
    'Byggfirma i Umeå | Söker du snickare, nybyggnation, renovering, tillbyggnad, uterum eller totalentreprenad nära dig? Jönssons Byggtjänst AB utför bygg och betong i Umeå och Västerbotten',
    'Jönssons Byggtjänst AB (Sjöråvägen 2D, 907 54 Umeå) är din lokala byggfirma och snickare i Umeå och Västerbotten. Nybyggnation, renovering, montage och betong. Ring 076-578 51 67!'
  );

  const { handleCallClick } = useCallModal();
  const heroBgRef = useRef<HTMLDivElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = images.hero.slides || [
    { url: '/gallery/gallery-7.jpg', alt: 'Nyproduktion av trävilla - Jönssons Byggtjänst AB', objectPosition: 'center 30%' },
    { url: '/gallery/gallery-8.jpg', alt: 'Uterum och altan under tak - Jönssons Byggtjänst AB', objectPosition: 'center 42%' },
    { url: '/gallery/gallery-2.jpg', alt: 'Takbyte - Jönssons Byggtjänst AB', objectPosition: 'center 55%' },
    { url: '/gallery/gallery-1.jpg', alt: 'Garage i Obbola - Jönssons Byggtjänst AB', objectPosition: 'center 45%' },
    { url: '/gallery/gallery-10.jpg', alt: 'Platsbyggd bastu - Jönssons Byggtjänst AB', objectPosition: 'center 55%' },
    { url: '/gallery/gallery-11.jpg', alt: 'Stomresning och montage - Jönssons Byggtjänst AB', objectPosition: 'center 42%' },
    { url: '/gallery/gallery-5.jpg', alt: 'Farstukvist och entré - Jönssons Byggtjänst AB', objectPosition: 'center 45%' },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length, currentSlide]);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (heroBgRef.current) {
            heroBgRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.5}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main style={{ fontFamily: 'var(--font-family)' }}>

      {/* ── SECTION 1: HERO ─────────────────────────────────────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: 'clamp(142px, 16vh, 172px)',
        paddingBottom: 'clamp(82px, 10vh, 104px)',
        boxSizing: 'border-box',
      }}>
        {/* Hero Slideshow Background with Parallax */}
        <div
          ref={heroBgRef}
          style={{
            position: 'absolute',
            inset: '-10% 0',
            zIndex: 0,
            overflow: 'hidden',
            willChange: 'transform',
          }}
        >
          {heroSlides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.url}
                style={{
                  position: 'absolute',
                  inset: 0,
                  opacity: isActive ? 1 : 0,
                  transition: 'opacity 1.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  pointerEvents: 'none',
                }}
              >
                <img
                  src={slide.url}
                  alt={slide.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: slide.objectPosition || 'center',
                    transform: isActive ? 'scale(1.04)' : 'scale(1.0)',
                    transition: 'transform 6s ease-out',
                    filter: 'brightness(0.92) contrast(1.04)',
                  }}
                />
              </div>
            );
          })}
        </div>
        {/* Subtle dark gradient overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.52) 55%, rgba(15, 23, 42, 0.26) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }} />

        <div style={{ ...container, position: 'relative', zIndex: 2, width: '100%', display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            maxWidth: '720px',
            margin: '0',
            paddingTop: '0',
            paddingBottom: '0',
          }}>
            {/* Top Location Line */}
            <ScrollReveal animation="fade-down" delay={0} duration={0.6}>
              <span style={{
                fontFamily: "'Outfit', sans-serif",
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                fontSize: 'clamp(0.7rem, 1.1vw, 0.8rem)',
                fontWeight: 700,
                color: 'rgba(255, 255, 255, 0.92)',
                display: 'block',
                marginBottom: '10px',
              }}>
                UMEÅ • VÄSTERBOTTEN • HOLMSUND • VÄNNÄS • SÄVAR
              </span>
            </ScrollReveal>

            {/* Huge Bold Headline (H1) with Elite Cover style reveal animation */}
            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              color: '#ffffff',
              fontSize: 'clamp(2.5rem, 5.4vw, 4.6rem)',
              fontWeight: 900,
              lineHeight: 1.02,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
              margin: '0 0 18px 0',
              textShadow: '0 4px 18px rgba(0, 0, 0, 0.75)',
            }}>
              <span className="hero-reveal-line">
                <span className="hero-reveal-inner hero-delay-1">JÖNSSONS</span>
              </span>
              <span className="hero-reveal-line">
                <span className="hero-reveal-inner hero-delay-2">BYGGTJÄNST AB</span>
              </span>
              <span style={{
                display: 'block',
                fontSize: 'clamp(0.95rem, 1.65vw, 1.2rem)',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: 'rgba(255, 255, 255, 0.9)',
                marginTop: '10px',
                lineHeight: 1.3,
              }}>
                BYGGFIRMA &amp; SNICKARE I UMEÅ
              </span>
            </h1>

            {/* Subtitle / Description */}
            <ScrollReveal animation="fade-up" delay={260} duration={0.8}>
              <p style={{
                fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
                color: 'rgba(255, 255, 255, 0.88)',
                fontSize: 'clamp(0.95rem, 1.4vw, 1.08rem)',
                lineHeight: 1.58,
                maxWidth: '580px',
                margin: '0 0 26px 0',
                textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
                fontWeight: 400,
                borderLeft: '2px solid var(--color-primary)',
                paddingLeft: '16px',
              }}>
                Jönssons Byggtjänst AB är en lokal byggfirma i Umeå som utför nybyggnation, renovering, tillbyggnad, montage och betongarbeten i hela Västerbotten. Med Alexander Jönsson som personlig kontaktperson får du gediget hantverk, tydliga offerter och trygga garantier från start till mål.
              </p>
            </ScrollReveal>

            {/* Action Buttons */}
            <ScrollReveal animation="fade-up" delay={400} duration={0.8}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                flexWrap: 'wrap',
              }}>
                <Button variant="primary" size="lg" href="/offert">
                  Begär kostnadsfri offert
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  href="tel:+46765785167"
                  onClick={handleCallClick}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Phone size={18} />
                    Ring 076-578 51 67
                  </span>
                </Button>
              </div>
            </ScrollReveal>

            {/* Compact Trust Strip */}
            <ScrollReveal animation="fade-up" delay={520} duration={0.8}>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '8px 18px',
                marginTop: '24px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.16)',
              }}>
                <a
                  href="https://www.google.com/maps?cid=8019568418460527972"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#ffffff',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <Star size={15} fill="#FBBC05" color="#FBBC05" />
                  <span>5,0 på Google</span>
                </a>
                <span style={{ color: 'rgba(255,255,255,0.35)' }}>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.9)', fontSize: '0.88rem', fontWeight: 500 }}>
                  <CheckCircle2 size={15} color="#ef4444" />
                  30 % ROT-avdrag
                </span>
                <span style={{ color: 'rgba(255,255,255,0.35)' }}>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.9)', fontSize: '0.88rem', fontWeight: 500 }}>
                  <CheckCircle2 size={15} color="#ef4444" />
                  Svar inom 24h
                </span>
                <span style={{ color: 'rgba(255,255,255,0.35)' }}>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'rgba(255,255,255,0.9)', fontSize: '0.88rem', fontWeight: 500 }}>
                  <MapPin size={15} color="#ef4444" />
                  Umeå &amp; Västerbotten
                </span>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Hero Slideshow Indicators */}
        <div
          aria-label="Välj bakgrundsbild"
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            padding: '8px 14px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.14)',
          }}
        >
          {heroSlides.map((slide, idx) => {
            const active = idx === currentSlide;
            return (
              <button
                key={slide.url}
                type="button"
                aria-label={`Visa bild ${idx + 1} av ${heroSlides.length}`}
                onClick={() => setCurrentSlide(idx)}
                style={{
                  width: active ? '26px' : '8px',
                  height: '8px',
                  borderRadius: '999px',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  background: active ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.45)',
                  transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            );
          })}
        </div>
      </section>

      {/* ── SECTION 2: VÅRA TJÄNSTER (MODERN CLEAN PHOTO CARDS) ───── */}
      <section
        id="tjanster"
        style={{
          background: '#f8fafc',
          padding: 'clamp(80px, 10vw, 120px) 0',
          borderTop: '1px solid #e2e8f0',
        }}
      >
        <div style={container}>
          {/* Clean Authentic Split-Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
          }}>
            <div style={{ maxWidth: '580px' }}>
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
                  Vad vi erbjuder
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.6vw, 2.7rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.18,
                }}>
                  Byggtjänster i Umeå med fokus på kvalitet
                </h2>
              </ScrollReveal>
            </div>

            <div style={{ maxWidth: '420px' }}>
              <ScrollReveal animation="fade-left" delay={150}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.65,
                  margin: '0 0 12px 0',
                }}>
                  Från nyproduktion och renovering till montage och betongarbeten i Umeå och Västerbotten.
                </p>
                <Link
                  to="/tjanster"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: 'var(--color-primary)',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    textDecoration: 'none',
                  }}
                >
                  Utforska alla tjänster <ArrowRight size={16} />
                </Link>
              </ScrollReveal>
            </div>
          </div>

          {/* Clean Modern Photo Grid - 4 Services with Icons */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}>
            {services.map((svc: ServiceItem, index: number) => (
              <ScrollReveal key={svc.slug} animation="fade-up" delay={index * 80}>
                <Link
                  to={svc.href}
                  className="modern-photo-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#ffffff',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    height: '100%',
                  }}
                  onMouseEnter={(e) => {
                    const card = e.currentTarget;
                    card.style.transform = 'translateY(-6px)';
                    card.style.boxShadow = '0 20px 40px rgba(15, 23, 42, 0.12)';
                    card.style.borderColor = 'rgba(220, 38, 38, 0.3)';
                    const img = card.querySelector('.card-photo') as HTMLElement;
                    if (img) img.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    const card = e.currentTarget;
                    card.style.transform = 'translateY(0)';
                    card.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.05)';
                    card.style.borderColor = '#e2e8f0';
                    const img = card.querySelector('.card-photo') as HTMLElement;
                    if (img) img.style.transform = 'scale(1)';
                  }}
                >
                  {/* Photo Container */}
                  <div style={{
                    position: 'relative',
                    width: '100%',
                    height: '190px',
                    overflow: 'hidden',
                    background: '#0f172a',
                  }}>
                    <img
                      src={svc.image}
                      alt={svc.title}
                      loading="lazy"
                      className="card-photo"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: svc.imagePosition || 'center',
                        display: 'block',
                        transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 40%, rgba(15, 23, 42, 0.6) 100%)',
                      pointerEvents: 'none',
                    }} />
                    {svc.badge && (
                      <span style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        background: 'rgba(15, 23, 42, 0.72)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        padding: '5px 11px',
                        borderRadius: '999px',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                      }}>
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  {/* Content Container */}
                  <div style={{
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}>
                    {/* Architectural Service Icon */}
                    <div style={{
                      marginBottom: '16px',
                      width: '50px',
                      height: '50px',
                      borderRadius: '12px',
                      background: 'rgba(220, 38, 38, 0.08)',
                      border: '1px solid rgba(220, 38, 38, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <ServiceIcon type={svc.slug} color="#dc2626" size={28} />
                    </div>

                    <h3 style={{
                      color: 'var(--color-text-dark)',
                      fontWeight: 800,
                      fontSize: '1.25rem',
                      margin: '0 0 10px 0',
                      letterSpacing: '-0.015em',
                      lineHeight: 1.25,
                    }}>
                      {svc.title}
                    </h3>
                    <p style={{
                      color: 'var(--color-gray-600)',
                      fontSize: '0.92rem',
                      lineHeight: 1.6,
                      margin: '0 0 20px 0',
                      flex: 1,
                    }}>
                      {svc.shortDescription}
                    </p>

                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: 'var(--color-primary)',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      marginTop: 'auto',
                      paddingTop: '14px',
                      borderTop: '1px solid #f1f5f9',
                    }}>
                      Läs mer <ArrowRight size={15} />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {/* Centered Button Underneath Grid */}
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <ScrollReveal animation="fade-up" delay={200}>
              <Button variant="primary" href="/tjanster" size="lg">
                Utforska alla tjänster <ArrowRight size={18} />
              </Button>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: DIN LOKALA BYGGFIRMA / OM OSS ─────────────── */}
      <section style={{ background: '#ffffff', padding: 'clamp(60px, 8vw, 100px) 0', borderTop: '1px solid #e2e8f0' }}>
        <div style={container}>
          <div className="two-col" style={{
            display: 'grid',
            gridTemplateColumns: 'clamp(280px, 35%, 400px) 1fr',
            gap: '60px',
            alignItems: 'center',
          }}>
            {/* Left: Company Image Card */}
            <ScrollReveal animation="fade-left" duration={0.8}>
              <div style={{
                position: 'relative',
                width: '100%',
                maxWidth: '440px',
                margin: '0 auto',
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 12px 36px rgba(15, 23, 42, 0.08)',
                border: '1px solid #e2e8f0',
                background: '#f8fafc',
                height: '380px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
              }}>
                <img
                  src={images.about.hero.url}
                  alt="Jönssons Byggtjänst AB"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: '16px',
                    display: 'block',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
              </div>
            </ScrollReveal>

            {/* Right: text */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <ScrollReveal animation="fade-right" duration={0.8}>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
                  lineHeight: 1.2,
                  margin: '0 0 14px 0',
                }}>
                  Din lokala byggpartner i Umeå och Västerbotten
                </h2>
              </ScrollReveal>
              <ScrollReveal animation="scale-x-left" delay={200} duration={0.6}>
                <span style={{ display: 'block', width: '60px', height: '3px', background: 'var(--color-primary)', borderRadius: '2px', margin: '0 0 24px' }} />
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={100}>
                <p style={{
                  color: 'var(--color-gray-600)',
                  fontSize: '1rem',
                  lineHeight: 1.75,
                  margin: '0 0 32px 0',
                }}>
                  Bakom Jönssons Byggtjänst AB står Alexander Jönsson. Med bas på Sjöråvägen 2D i Umeå utför vi allt inom nyproduktion, renovering, montage och professionella betongarbeten i hela Västerbotten. Vi kombinerar gedigen yrkeskunskap med personligt engagemang och noggrann planering, så att du får ett väl genomfört projekt från start till mål.
                </p>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={200}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {[
                    'En och samma kontaktperson, Alexander Jönsson, från start till mål',
                    'Tydliga offerter, fasta priser och direkt ROT-avdrag (30%)',
                    'Totalentreprenad för nybyggnation, renovering, montage och betong',
                    'Lokal närvaro och starkt kvalitetsfokus i Umeå med omnejd',
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <CheckCircle2 size={24} color="var(--color-primary)" style={{ flexShrink: 0 }} />
                      <span style={{ color: 'var(--color-text-dark)', fontWeight: 600, fontSize: '0.95rem' }}>
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal animation="fade-right" duration={0.8} delay={250}>
                <div style={{ marginTop: '32px' }}>
                  <Button variant="dark" href="/om-oss">
                    Läs mer om oss
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 4: REFERENSER / PROJEKT ──────────────────────── */}
      <ProjectsGallery />

      {/* ── SECTION 5: HUR DET FUNGERAR ── */}
      <section style={{
        background: '#111827',
        padding: 'clamp(72px, 9vw, 110px) 0',
        position: 'relative',
      }}>
        <div style={container}>
          {/* Header */}
          <ScrollReveal animation="fade-up">
            <div style={{
              borderBottom: '1px solid rgba(255,255,255,0.1)',
              paddingBottom: '32px',
              marginBottom: '0',
            }}>
              <span style={{
                color: 'var(--color-primary)',
                fontWeight: 700,
                fontSize: '0.78rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '12px',
              }}>
                Arbetsgång
              </span>
              <div className="process-header-row" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '40px',
                flexWrap: 'wrap',
              }}>
                <h2 style={{
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: 'clamp(1.8rem, 3.4vw, 2.5rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.15,
                  maxWidth: '500px',
                }}>
                  Tre steg till ditt färdiga projekt
                </h2>
                <p style={{
                  color: 'rgba(255,255,255,0.76)',
                  fontSize: '0.96rem',
                  lineHeight: 1.7,
                  margin: 0,
                  maxWidth: '380px',
                }}>
                  En kontaktperson, tydliga priser och full insyn från första samtal till slutbesiktning.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Three numbered steps */}
          <div className="process-cols" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
            marginTop: '36px',
          }}>
            {[
              {
                step: '01',
                title: 'Kontakta oss',
                desc: 'Ring, mejla eller fyll i formuläret. Berätta om ditt projekt så återkopplar vi inom 24 timmar.',
              },
              {
                step: '02',
                title: 'Platsbesök och offert',
                desc: 'Vi kommer ut, tittar på förutsättningarna och tar fram en tydlig offert med fast pris.',
              },
              {
                step: '03',
                title: 'Vi bygger',
                desc: 'Arbetet utförs med yrkesstolthet, löpande kontakt och trygga garantier.',
              },
            ].map(({ step, title, desc }, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 120} duration={0.6}>
                <div style={{
                  padding: 'clamp(24px, 3vw, 32px)',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  borderRadius: '18px',
                  height: '100%',
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '18px',
                  }}>
                    <span style={{
                      fontFamily: "'Outfit', sans-serif",
                      fontSize: '1.75rem',
                      fontWeight: 900,
                      lineHeight: 1,
                      color: 'var(--color-primary)',
                      letterSpacing: '-0.03em',
                    }}>
                      {step}
                    </span>
                    <span style={{
                      height: '1px',
                      flex: 1,
                      background: 'linear-gradient(90deg, rgba(220, 38, 38, 0.55) 0%, rgba(255, 255, 255, 0.08) 100%)',
                    }} />
                  </div>
                  <h3 style={{
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    margin: '0 0 10px 0',
                  }}>
                    {title}
                  </h3>
                  <p style={{
                    color: 'rgba(255,255,255,0.78)',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    margin: 0,
                  }}>
                    {desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: MID CTA ──────────────────────────────────── */}
      <section style={{
        position: 'relative',
        padding: 'clamp(50px, 7vw, 80px) 0',
        textAlign: 'center',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url(/gallery/gallery-12.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 46%',
        }} />
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,31,46,0.88)' }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <ScrollReveal animation="scale-in">
            <h2 style={{
              color: 'var(--color-white)',
              fontWeight: 800,
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              margin: '0 0 12px 0',
            }}>
              Nyfiken på vad ditt projekt kostar?
            </h2>
            <p style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '1rem',
              margin: '0 0 32px 0',
              lineHeight: 1.7,
            }}>
              Vi skickar en kostnadsfri offert inom 24 timmar.
            </p>
            <Button variant="primary" size="lg" href="/offert">
              Begär offert
            </Button>
          </ScrollReveal>
        </div>
      </section>

      {/* ── SECTION 7: KUNDRECENSIONER ──────────────────────────── */}
      <section style={{ background: 'var(--color-light)', padding: 'clamp(60px, 8vw, 100px) 0' }}>
        <div style={container}>
          {/* Clean Authentic Split-Header */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '24px',
            marginBottom: '44px',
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
                  Kundomdömen
                </span>
                <h2 style={{
                  color: 'var(--color-text-dark)',
                  fontWeight: 800,
                  fontSize: 'clamp(1.9rem, 3.4vw, 2.6rem)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  lineHeight: 1.2,
                }}>
                  Vad säger våra kunder?
                </h2>
              </ScrollReveal>
            </div>

            <div>
              <ScrollReveal animation="fade-left" delay={100}>
                <a
                  href="https://www.google.com/maps?cid=8019568418460527972"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '0.92rem',
                    color: '#4b5563',
                    fontWeight: 500,
                    background: '#ffffff',
                    padding: '10px 18px',
                    borderRadius: '50px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
                    textDecoration: 'none',
                  }}
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" style={{ flexShrink: 0 }}>
                    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.13h4.01c2.34-2.16 3.69-5.32 3.69-8.75z" />
                    <path fill="#34A853" d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-4.01-3.13c-1.11.75-2.53 1.19-3.95 1.19-3.04 0-5.61-2.05-6.53-4.82H1.31v3.23A12 12 0 0 0 12 24z" />
                    <path fill="#FBBC05" d="M5.47 14.33A7.16 7.16 0 0 1 5 12c0-.8.14-1.58.39-2.33V6.44H1.31A11.96 11.96 0 0 0 0 12c0 2.05.52 4 1.31 5.67l4.16-3.34z" />
                    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.22 0 12 0A12 12 0 0 0 1.31 6.44l4.16 3.23a7.18 7.18 0 0 1 6.53-4.92z" />
                  </svg>
                  <span style={{ fontWeight: 700, color: '#111827' }}>5,0 / 5</span>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="#FBBC05" color="#FBBC05" />
                    ))}
                  </div>
                  <span style={{ color: 'var(--color-gray-600)', fontSize: '0.85rem' }}>(3 Google-recensioner)</span>
                </a>
              </ScrollReveal>
            </div>
          </div>

          <div className="reviews-grid">
            {[
              {
                name: 'Christer Nordenelv',
                text: 'Dom hjälpte oss att bygga en vedeldad bastu. Mycket nöjd! Trevliga och lyhörda snickare med snabb återkoppling och bra lösningar. Uppfyllde förväntningarna – kan absolut rekommendera.',
                stars: 5,
                date: 'Google-recension',
                authorSub: '3 recensioner • 1 foto',
                priceAssessment: 'Prisbedömning: Rimligt pris',
              },
              {
                name: 'Thomas M',
                text: 'Trevligt bemötande, effektiv, bra resultat, och bra pris ovanpå det! Mycket nöjd!',
                stars: 5,
                date: 'Google-recension',
                authorSub: '1 recension',
                priceAssessment: 'Prisbedömning: Bra pris',
              },
              {
                name: 'Johan Bäckman',
                text: '',
                stars: 5,
                date: 'Google-recension',
                authorSub: '1 recension',
                priceAssessment: 'Prisbedömning: Bra pris',
              },
            ].map((review, i) => {
              const delay = i * 150;
              return (
                <ScrollReveal key={i} animation="fade-up" delay={delay}>
                  <ReviewCard review={review} />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 8: VANLIGA FRÅGOR (FAQ - DARK CONTRAST BREAK) ── */}
      <section style={{
        background: '#0f172a',
        padding: 'clamp(70px, 9vw, 110px) 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle decorative glow */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 85% 25%, rgba(220, 38, 38, 0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
        <div style={{ ...container, position: 'relative', zIndex: 1 }}>
          <FAQAccordion
            items={homeFaqItems}
            title="Vanliga frågor"
            subtitle="Här hittar du svar på vanliga funderingar kring offerter, ROT avdrag och hur vi arbetar."
            buttonText="Kontakta oss direkt"
            buttonLink="/kontakt"
            dark={true}
          />
        </div>
      </section>

      {/* ── SECTION 9: LOKAL KARTA & NAP ─────────────────────────── */}
      <LocalMapSection />

      {/* ── SOCIAL MEDIA BANNER ─────────────────────────────────── */}
      <SocialBanner />

      {/* ── SECTION 10: CTA BANNER ───────────────────────────────── */}
      <CTABanner />

      {/* ── TWEAKED SPACED STYLES ───────────────────────────────── */}
      <style>{`
        .spaced-screenshot-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(20px, 3vw, 32px);
        }
        .spaced-tile {
          position: relative;
          display: block;
          text-decoration: none;
          aspect-ratio: 16/10;
          border-radius: 16px;
          overflow: hidden;
          background: #000;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.06);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease;
        }
        .spaced-tile-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .spaced-tile-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.05) 30%, rgba(0, 0, 0, 0.88) 100%);
          transition: background 0.4s ease;
        }
        .spaced-tile:hover {
          transform: translateY(-6px);
          border-color: rgba(217, 119, 6, 0.45);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.16);
        }
        .spaced-tile:hover .spaced-tile-img {
          transform: scale(1.06);
        }
        .spaced-tile:hover .spaced-tile-overlay {
          background: linear-gradient(180deg, rgba(0, 0, 0, 0.1) 20%, rgba(0, 0, 0, 0.92) 100%);
        }
        .spaced-tile-content {
          position: absolute;
          inset: auto 0 0 0;
          padding: 24px 24px 22px 24px;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          z-index: 2;
        }
        .spaced-tile-left {
          display: flex;
          flex-direction: column;
        }
        .spaced-tile-title {
          color: #ffffff;
          font-weight: 700;
          font-size: clamp(1.1rem, 1.8vw, 1.4rem);
          margin: 0;
          line-height: 1.2;
          letter-spacing: -0.01em;
          text-shadow: 0 2px 8px rgba(0,0,0,0.8);
        }
        .spaced-tile-right {
          flex-shrink: 0;
          margin-left: 12px;
        }
        .spaced-tile-action {
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.82rem;
          font-weight: 600;
          transition: color 0.3s ease;
        }
        .spaced-tile:hover .spaced-tile-action {
          color: var(--color-primary);
        }

        /* Elite Cover style hero text reveal animation */
        .hero-reveal-line {
          display: block;
          overflow: hidden;
          padding: 0.18em 0 0.12em 0;
        }
        .hero-reveal-line + .hero-reveal-line {
          margin-top: -0.16em;
        }
        .hero-reveal-inner {
          display: block;
          transform: translateY(115%) rotate(1.2deg);
          transform-origin: 0% 100%;
          opacity: 0;
          animation: heroSlideUpMask 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }
        .hero-reveal-inner.hero-delay-1 {
          animation-delay: 0.12s;
        }
        .hero-reveal-inner.hero-delay-2 {
          animation-delay: 0.32s;
        }
        @keyframes heroSlideUpMask {
          0% {
            transform: translateY(115%) rotate(1.2deg);
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          100% {
            transform: translateY(0%) rotate(0deg);
            opacity: 1;
          }
        }

        .review-card-el {
          background: var(--color-white);
          border: 1px solid #EDE8E0;
          border-radius: var(--border-radius-lg);
          padding: 28px 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.4s ease, box-shadow 0.4s ease;
        }
        .review-card-el:hover {
          transform: translateY(-5px) rotate(-0.5deg);
          box-shadow: 0 16px 40px rgba(28,21,16,0.10);
        }
        @media (max-width: 1024px) {
          .spaced-screenshot-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .reviews-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 860px) {
          .process-header-row { flex-direction: column !important; align-items: flex-start !important; }
          .process-cols { grid-template-columns: 1fr !important; }
          .process-cols > div > div { border-left: none !important; border-top: 1px solid rgba(255,255,255,0.08) !important; }
        }
        @media (max-width: 768px) {
          .spaced-screenshot-grid { grid-template-columns: 1fr !important; }
          .two-col { grid-template-columns: 1fr !important; gap: 32px !important; }
          .reviews-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
        }
      `}</style>
    </main>
  );
}
