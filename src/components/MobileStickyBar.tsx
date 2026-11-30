import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, FileText } from 'lucide-react';
import { useCallModal } from '../context/CallModalContext';

export default function MobileStickyBar() {
  const { handleCallClick } = useCallModal();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hide on dedicated quote/contact pages where form is already front and center
  if (pathname === '/offert' || pathname === '/kontakt') return null;

  return (
    <>
      <div
        className={`mobile-sticky-cta ${visible ? 'is-visible' : ''}`}
        role="region"
        aria-label="Snabbkontakt"
      >
        <a
          href="tel:+46765785167"
          onClick={handleCallClick}
          className="mobile-sticky-btn mobile-sticky-call"
        >
          <Phone size={17} />
          <span>Ring oss</span>
        </a>
        <Link to="/offert" className="mobile-sticky-btn mobile-sticky-quote">
          <FileText size={17} />
          <span>Begär offert</span>
        </Link>
      </div>

      <style>{`
        .mobile-sticky-cta {
          display: none;
        }

        @media (max-width: 768px) {
          .mobile-sticky-cta {
            position: fixed;
            left: 12px;
            right: 12px;
            bottom: calc(12px + env(safe-area-inset-bottom, 0px));
            z-index: 950;
            display: grid;
            grid-template-columns: 1fr 1.25fr;
            gap: 10px;
            padding: 8px;
            border-radius: 16px;
            background: rgba(15, 23, 42, 0.94);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.14);
            box-shadow: 0 14px 36px rgba(2, 6, 23, 0.42);
            transform: translateY(120%);
            opacity: 0;
            pointer-events: none;
            transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
          }

          .mobile-sticky-cta.is-visible {
            transform: translateY(0);
            opacity: 1;
            pointer-events: auto;
          }

          .mobile-sticky-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 12px 14px;
            border-radius: 11px;
            font-family: var(--font-family);
            font-size: 0.92rem;
            font-weight: 700;
            text-decoration: none;
            line-height: 1;
          }

          .mobile-sticky-call {
            background: rgba(255, 255, 255, 0.1);
            color: #ffffff;
            border: 1px solid rgba(255, 255, 255, 0.16);
          }

          .mobile-sticky-quote {
            background: var(--color-primary);
            color: #ffffff;
            box-shadow: 0 4px 14px rgba(220, 38, 38, 0.35);
          }
        }
      `}</style>
    </>
  );
}
