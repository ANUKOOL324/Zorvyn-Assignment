import { Command, PieChart, Activity, Wallet, ShieldCheck, Zap, Menu, X, Mail, Send, Globe, Users, Code } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useState, useRef, useEffect } from 'react';

const c = {
  surface:              '#fafafa',
  surfaceContainerLow:  '#f5f5f7',
  surfaceContainerLowest: '#ffffff',
  surfaceContainer:     '#fef2f2',
  surfaceContainerHigh: '#ffe4e6',
  surfaceDim:           '#f4f4f5',
  surfaceBright:        '#ffffff',
  onSurface:            '#0f172a',
  onSurfaceVariant:     '#475569',
  onBackground:         '#0f172a',
  outlineVariant:       '#e2e8f0',
  outline:              '#94a3b8',
  primary:              '#f43f5e',
  primaryContainer:     '#fb7185',
  onPrimary:            '#ffffff',
  inverseSurface:       '#1e293b',
  inverseOnSurface:     '#f8fafc',
};

const glassCard: React.CSSProperties = {
  background: 'rgba(255,255,255,0.7)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  border: '1px solid rgba(255,255,255,0.3)',
};

export default function LandingPage() {
  const navigate = useNavigate();

  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navElevated, setNavElevated] = useState(false);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0, opacity: 1 });

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' }
  ];

  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const sectionRefs = {
    home: useRef<HTMLElement>(null),
    features: useRef<HTMLElement>(null),
    pricing: useRef<HTMLElement>(null)
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      setNavElevated(window.scrollY > 20);

      let currentIdx = 0;
      if (sectionRefs.pricing.current && scrollPos >= sectionRefs.pricing.current.offsetTop - 50) {
        currentIdx = 2;
      } else if (sectionRefs.features.current && scrollPos >= sectionRefs.features.current.offsetTop - 50) {
        currentIdx = 1;
      } else {
        currentIdx = 0;
      }

      setActiveIdx(currentIdx);

      if (hoveredIdx === null) {
        const el = navRefs.current[currentIdx];
        if (el) {
          setUnderlineStyle({
            left: el.offsetLeft,
            width: el.offsetWidth,
            opacity: 1
          });
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hoveredIdx]);

  useEffect(() => {
    const targetIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;
    const el = navRefs.current[targetIdx];
    if (el) {
      setUnderlineStyle({
        left: el.offsetLeft,
        width: el.offsetWidth,
        opacity: 1
      });
    }
  }, [activeIdx, hoveredIdx]);

  const handleMouseEnter = (idx: number) => {
    setHoveredIdx(idx);
  };

  const handleMouseLeave = () => {
    setHoveredIdx(null);
  };

  useEffect(() => {
    const root = document.querySelector('.landing-page') as HTMLElement | null;
    if (!root) return;

    const revealTargets = Array.from(
      root.querySelectorAll(
        'section, .features-grid > div, .pricing-grid > div, .preview-badge, .footer-grid-redesign > div'
      )
    ) as HTMLElement[];

    revealTargets.forEach((el, i) => {
      el.classList.add('reveal-on-scroll');
      el.style.setProperty('--reveal-delay', `${Math.min(i * 35, 220)}ms`);
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: '0px 0px -10% 0px' }
    );

    revealTargets.forEach(el => observer.observe(el));

    const popTargets = Array.from(
      root.querySelectorAll(
        '.features-grid > div, .pricing-grid > div, .preview-badge, .hero-stack-card, .landing-panel-card'
      )
    ) as HTMLElement[];
    popTargets.forEach(el => el.classList.add('pop-translate'));

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        root.style.setProperty('--scroll-y', `${window.scrollY}px`);
        rafId = 0;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      popTargets.forEach(el => el.classList.remove('pop-translate'));
    };
  }, []);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@400;500;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .landing-page {
          --landing-max: 1280px;
        }

        .landing-page .hidden-mobile {
          display: flex;
        }

        .landing-page .mobile-only {
          display: none;
        }

        .landing-page .section-padding {
          padding: 96px 32px;
        }

        .landing-page .hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
          gap: 56px;
          align-items: center;
        }

        .landing-page .features-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .landing-page .pricing-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          align-items: stretch;
        }

        .landing-page .footer-grid-redesign {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr 1.5fr;
          gap: 40px;
        }

        .landing-page .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .landing-page .reveal-on-scroll {
          opacity: 0;
          transform: translateY(24px) scale(0.985);
          transition: opacity 0.72s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.72s cubic-bezier(0.2, 0.8, 0.2, 1);
          transition-delay: var(--reveal-delay, 0ms);
        }

        .landing-page .reveal-on-scroll.is-visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        .landing-page .parallax-wash {
          transform: translateY(calc(var(--scroll-y, 0px) * -0.08));
          will-change: transform;
          transition: transform 0.15s linear;
        }

        .landing-page .pop-translate {
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.45s ease, opacity 0.4s ease, background 0.35s ease, border-color 0.35s ease;
          will-change: transform;
          transform: translate3d(0, 0, 0) scale(1);
        }

        @media (hover: hover) {
          .landing-page .pop-translate:hover {
            transform: translate3d(0, -8px, 0) scale(1.018) !important;
          }
        }

        .landing-page .pop-translate:active {
          transform: translate3d(0, -2px, 0) scale(0.99) !important;
          transition-duration: 0.16s;
        }

        .landing-page .landing-btn-primary,
        .landing-page .landing-btn-outline,
        .landing-page .landing-btn-ghost,
        .landing-page .landing-btn-nav-primary,
        .landing-page .landing-btn-nav-outline,
        .landing-page .landing-btn-surface {
          transform: translate3d(0, 0, 0);
          transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.42s ease, background 0.3s ease, border-color 0.3s ease, filter 0.3s ease;
          will-change: transform;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-primary:hover,
          .landing-page .landing-btn-nav-primary:hover {
            transform: translate3d(0, -5px, 0) scale(1.035);
            box-shadow: 0 16px 40px rgba(244, 63, 94, 0.42);
            filter: brightness(1.03);
          }
          .landing-page .landing-btn-outline:hover,
          .landing-page .landing-btn-nav-outline:hover {
            transform: translate3d(0, -4px, 0) scale(1.02);
            box-shadow: 0 12px 28px rgba(15, 23, 42, 0.08);
          }
        }

        .landing-page .landing-btn-primary:active,
        .landing-page .landing-btn-nav-primary:active {
          transform: translate3d(0, 0, 0) scale(0.98);
          transition-duration: 0.14s;
        }

        .landing-page .landing-btn-outline:active,
        .landing-page .landing-btn-nav-outline:active,
        .landing-page .landing-btn-ghost:active,
        .landing-page .landing-btn-surface:active {
          transform: translate3d(0, 0, 0) scale(0.98);
          transition-duration: 0.14s;
        }

        .landing-page .landing-btn-pricing {
          transform: translate3d(0, 0, 0);
          transition: transform 0.42s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.4s ease, background 0.3s ease, filter 0.3s ease;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-pricing:hover {
            transform: translate3d(0, -4px, 0) scale(1.04);
            filter: brightness(1.06);
          }
        }

        .landing-page .landing-btn-pricing:active {
          transform: translate3d(0, 0, 0) scale(0.98);
          transition-duration: 0.14s;
        }

        .landing-page .landing-btn-nav-outline {
          background: transparent !important;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-nav-outline:hover {
            background: #f5f5f7 !important;
          }
        }

        .landing-page .landing-btn-outline-hero {
          background: transparent !important;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-outline-hero:hover {
            background: #ffffff !important;
          }
        }

        .landing-page .landing-btn-surface {
          background: #ffffff !important;
          color: #0f172a !important;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-surface:hover {
            transform: translate3d(0, -5px, 0) scale(1.04);
            box-shadow: 0 16px 44px rgba(0, 0, 0, 0.22);
          }
        }

        .landing-page .landing-btn-ghost {
          background: transparent !important;
          border: 1px solid rgba(255, 255, 255, 0.2) !important;
        }

        @media (hover: hover) {
          .landing-page .landing-btn-ghost:hover {
            background: rgba(255, 255, 255, 0.08) !important;
            transform: translate3d(0, -4px, 0) scale(1.03);
            box-shadow: 0 14px 36px rgba(0, 0, 0, 0.22);
          }
        }

        .landing-page .landing-btn-icon-pop {
          transition: transform 0.38s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @media (hover: hover) {
          .landing-page .landing-btn-icon-pop:hover {
            transform: scale(1.1);
          }
        }

        .landing-page .landing-btn-icon-pop:active {
          transform: scale(0.94);
          transition-duration: 0.12s;
        }

        .landing-page .pricing-card {
          transform: translate3d(0, 0, 0);
          transition: transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.48s ease, border-color 0.35s ease !important;
          will-change: transform;
        }

        .landing-page .pricing-card--featured {
          transform: translate3d(0, 0, 0) scale(1.03);
        }

        @media (hover: hover) {
          .landing-page .pricing-card:hover {
            transform: translate3d(0, -12px, 0) scale(1.02) !important;
            box-shadow: 0 22px 48px rgba(0, 0, 0, 0.35) !important;
            border-color: rgba(255, 255, 255, 0.18) !important;
          }
          .landing-page .pricing-card--featured:hover {
            transform: translate3d(0, -14px, 0) scale(1.055) !important;
            box-shadow: 0 28px 64px rgba(244, 63, 94, 0.32) !important;
          }
        }

        .landing-page .hero-stack-card {
          transform: translate3d(0, 0, 0) scale(1);
          transition: transform 0.48s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.42s ease;
          will-change: transform;
        }

        @media (hover: hover) {
          .landing-page .hero-card-main:hover {
            transform: translate3d(-2px, -14px, 0) scale(1.02) !important;
            box-shadow: 0 36px 88px rgba(244, 63, 94, 0.18) !important;
          }
          .landing-page .hero-card-left:hover {
            transform: translate3d(-6px, -12px, 0) scale(1.018) !important;
            box-shadow: 0 28px 72px rgba(244, 63, 94, 0.16) !important;
          }
          .landing-page .hero-card-back:hover {
            transform: translate3d(6px, -12px, 0) scale(1.018) !important;
            box-shadow: 0 40px 100px rgba(0, 0, 0, 0.12) !important;
          }
        }

        .landing-page .feature-card-pop {
          transform: translate3d(0, 0, 0) scale(1);
          transition: transform 0.52s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.45s ease, border-color 0.35s ease;
          will-change: transform;
        }

        .landing-page .features-grid .feature-card-pop.reveal-on-scroll {
          transform: translate3d(0, 28px, 0) scale(0.965);
          opacity: 0;
          transition-duration: 0.92s;
          transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }

        .landing-page .features-grid .feature-card-pop.reveal-on-scroll.is-visible {
          transform: translate3d(0, 0, 0) scale(1);
          opacity: 1;
        }

        @media (hover: hover) {
          .landing-page .feature-card-pop:hover {
            transform: translate3d(2px, -14px, 0) scale(1.02) !important;
            box-shadow: 0 24px 60px rgba(244,63,94,0.18) !important;
          }
          .landing-page .features-grid .feature-card-pop:nth-child(2):hover {
            transform: translate3d(0, -14px, 0) scale(1.02) !important;
          }
          .landing-page .features-grid .feature-card-pop:nth-child(3):hover {
            transform: translate3d(-2px, -14px, 0) scale(1.02) !important;
          }
        }

        .landing-page .landing-panel-card {
          transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.45s ease;
          will-change: transform;
        }

        @media (hover: hover) {
          .landing-page .landing-panel-card:hover {
            transform: translate3d(0, -4px, 0) scale(1.008);
            box-shadow: 0 28px 70px rgba(0, 0, 0, 0.2);
          }
        }

        @keyframes landingFadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes landingFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .landing-page nav {
          animation: landingFadeUp 0.5s ease both;
        }

        .landing-page #home .hero-grid > div:first-child {
          animation: landingFadeUp 0.8s ease both;
        }

        .landing-page #home .hero-grid > div:last-child {
          animation: landingFadeUp 1s ease both;
        }

        .landing-page .features-grid > div {
          animation: none;
        }

        .landing-page .pricing-grid > div {
          animation: none;
        }

        .landing-page .preview-badge {
          animation: landingFloat 4.2s ease-in-out infinite;
        }

        @media (max-width: 1200px) {
          .landing-page #home .hero-grid {
            gap: 40px;
          }
          .landing-page .footer-grid-redesign {
            grid-template-columns: 1fr 1fr 1fr;
          }
        }

        @media (max-width: 991px) {
          .landing-page .section-padding {
            padding: 80px 24px;
          }
          .landing-page #home {
            min-height: auto !important;
            padding-top: 128px !important;
            padding-bottom: 80px !important;
          }
          .landing-page #home .hero-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .landing-page #home .hidden-mobile {
            display: none !important;
          }
          .landing-page .features-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .landing-page .pricing-grid {
            grid-template-columns: 1fr;
          }
          .landing-page .pricing-grid > div {
            transform: none !important;
          }
          .landing-page .insights-content {
            text-align: left !important;
            align-items: flex-start !important;
          }
          .landing-page .footer-grid-redesign {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
        }

        @media (max-width: 768px) {
          .landing-page .section-padding {
            padding: 68px 16px;
          }
          .landing-page nav > div {
            padding: 14px 16px !important;
          }
          .landing-page .hidden-mobile {
            display: none !important;
          }
          .landing-page .mobile-only {
            display: inline-flex !important;
          }
          .landing-page #home {
            padding-top: 112px !important;
            padding-bottom: 56px !important;
          }
          .landing-page #home h1 {
            font-size: clamp(2rem, 9vw, 2.8rem) !important;
          }
          .landing-page #home p {
            font-size: 16px !important;
            line-height: 1.6 !important;
          }
          .landing-page #home [style*="display: flex"][style*="flexWrap: wrap"] {
            width: 100%;
            flex-direction: column;
            align-items: stretch;
          }
          .landing-page #home [style*="display: flex"][style*="flexWrap: wrap"] a {
            width: 100%;
            justify-content: center;
            padding-left: 20px !important;
            padding-right: 20px !important;
          }
          .landing-page .features-grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .landing-page .pricing-grid > div,
          .landing-page .features-grid > div {
            padding: 22px 18px !important;
            border-radius: 16px !important;
          }
          .landing-page .pricing-card,
          .landing-page .pricing-card--featured {
            transform: none !important;
            box-shadow: none !important;
          }
          .landing-page .footer-grid-redesign {
            grid-template-columns: 1fr;
            gap: 22px;
          }
          .landing-page .footer-bottom {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
          .landing-page .reveal-on-scroll {
            transform: translateY(16px) scale(0.99);
          }
          .landing-page .pop-translate:hover,
          .landing-page .pop-translate:active,
          .landing-page .hero-stack-card:hover,
          .landing-page .hero-stack-card:active,
          .landing-page .feature-card-pop:hover,
          .landing-page .feature-card-pop:active {
            transform: translateY(0) scale(1);
          }
        }

        @media (max-width: 420px) {
          .landing-page #home {
            padding-top: 106px !important;
          }
          .landing-page nav h1 {
            font-size: 20px !important;
          }
          .landing-page #home h1 {
            letter-spacing: -0.03em !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .landing-page * {
            animation: none !important;
            transition: none !important;
          }
          .landing-page .parallax-wash {
            transform: none !important;
          }
        }
      `}</style>

      <div
        className="landing-page"
        style={{
          background: 'transparent',
          color: c.onSurface,
          fontFamily: "'Manrope', sans-serif",
          overflowX: 'hidden',
        } as React.CSSProperties}
      >
        {mobileMenuOpen && (
          <div
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: '#fafafa',
              zIndex: 99999,
              display: 'flex',
              flexDirection: 'column',
              padding: '80px 32px',
              gap: 24,
              overflowY: 'auto'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Command color="white" size={20} />
                </div>
                <span style={{ fontWeight: 800, fontSize: 20, color: c.onSurface }}>FinanceIQ</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                style={{ background: 'none', border: 'none', color: '#0f172a', cursor: 'pointer', padding: 8 }}
              >
                <X size={32} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {navItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#0f172a',
                    textDecoration: 'none',
                    padding: '16px 0',
                    borderBottom: `1px solid rgba(0,0,0,0.1)`
                  }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 40, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Link
                to="/dashboard"
                className="landing-btn-primary"
                style={{
                  height: 60,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                  color: 'white',
                  borderRadius: 16,
                  fontWeight: 800,
                  fontSize: 18,
                  textDecoration: 'none',
                  boxShadow: '0 10px 25px rgba(244,63,94,0.3)'
                }}
              >
                Open Dashboard
              </Link>
            </div>
          </div>
        )}
        <nav
          style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 50,
            background: navElevated ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.14)',
            backdropFilter: navElevated ? 'blur(24px)' : 'blur(10px)',
            WebkitBackdropFilter: navElevated ? 'blur(24px)' : 'blur(10px)',
            boxShadow: navElevated ? '0 10px 40px rgba(26,43,60,0.08)' : '0 2px 12px rgba(26,43,60,0.02)',
            borderBottom: navElevated ? '1px solid rgba(148,163,184,0.22)' : '1px solid rgba(255,255,255,0.08)',
            transition: 'background 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              maxWidth: 1440,
              margin: '0 auto',
              padding: '16px 20px',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
              onClick={() => navigate('/')}
            >
              <div
                className="glass-border shadow-lg shadow-brand/20"
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                  overflow: 'hidden',
                }}
              >
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer"></div>
                <Command strokeWidth={2.5} size={20} style={{ color: 'white', position: 'relative', zIndex: 1 }} />
              </div>
              <h1 style={{
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: '-0.04em',
                color: c.onSurface,
                fontFamily: "'Inter', sans-serif",
                display: 'flex',
                alignItems: 'baseline'
              }}>
                Finance<span style={{
                  background: 'linear-gradient(to bottom right, #f43f5e, #be123c)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: 900
                }}>IQ</span>
                <span style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#f43f5e',
                  marginLeft: 3,
                  boxShadow: '0 0 8px rgba(244,63,94,0.4)',
                }} className="animate-pulse" />
              </h1>
            </div>

            <div
              style={{
                position: 'absolute',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                alignItems: 'center',
                gap: 32
              }}
              className="hidden-mobile"
              onMouseLeave={handleMouseLeave}
            >
              <div
                style={{
                  position: 'absolute',
                  bottom: -10,
                  height: 2,
                  background: '#f43f5e',
                  borderRadius: 2,
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  ...underlineStyle
                }}
              />

              {navItems.map((item, i) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    ref={el => { navRefs.current[i] = el; }}
                    onMouseEnter={() => handleMouseEnter(i)}
                    style={{
                      color: (hoveredIdx === i || activeIdx === i) ? c.primary : c.onSurfaceVariant,
                      fontWeight: 700,
                      fontSize: 14,
                      letterSpacing: '-0.01em',
                      textDecoration: 'none',
                      transition: 'color .2s',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '8px 0',
                    }}
                  >
                    {item.label}
                  </a>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div className="hidden-mobile" style={{ gap: 16 }}>
                <Link
                  to="/dashboard"
                  className="landing-btn-nav-outline"
                  style={{
                    padding: '10px 28px',
                    fontSize: 14,
                    fontWeight: 800,
                    background: 'transparent',
                    color: c.onSurface,
                    borderRadius: 9999,
                    border: `1px solid ${c.outlineVariant}`,
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  Log in
                </Link>
                <Link
                  to="/dashboard"
                  className="landing-btn-nav-primary"
                  style={{
                    padding: '10px 28px',
                    fontSize: 14,
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                    color: 'white',
                    borderRadius: 9999,
                    border: 'none',
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    boxShadow: '0 8px 20px rgba(244,63,94,0.3)',
                  }}
                >
                  Get Started
                </Link>
              </div>

              <button
                className="mobile-only"
                onClick={() => setMobileMenuOpen(true)}
                style={{
                  display: 'none',
                  background: 'none',
                  border: 'none',
                  color: c.onSurface,
                  cursor: 'pointer',
                  padding: 8
                }}
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </nav>

        <main>
          <section
            id="home"
            ref={sectionRefs.home}
            style={{
              position: 'relative',
              paddingTop: 160,
              paddingBottom: 128,
              minHeight: '100vh',
              display: 'flex',
              alignItems: 'center',
              overflow: 'hidden',
            }}
            className="section-padding"
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                background: `linear-gradient(135deg, ${c.surface} 0%, ${c.surfaceContainerLow} 100%)`,
                opacity: 0.5,
              }}
              className="parallax-wash"
            />

            <div
              style={{
                maxWidth: 1280,
                margin: '0 auto',
                padding: '0 32px',
                position: 'relative',
                zIndex: 1,
              }}
              className="hero-grid"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <h1
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: '-0.04em',
                    color: c.onSurface,
                    margin: 0,
                  }}
                >
                  Understand your<br />money clearly
                </h1>

                <p
                  style={{
                    fontSize: 20,
                    color: c.onSurfaceVariant,
                    maxWidth: 480,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  Track spending and income with atmospheric clarity. Experience a financial
                  dashboard built for the modern era — fast, beautiful, and genuinely insightful.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, paddingTop: 16 }}>
                  <Link
                    to="/dashboard"
                    className="landing-btn-primary"
                    style={{
                      height: 56,
                      padding: '0 40px',
                      background: c.primary,
                      color: 'white',
                      borderRadius: 9999,
                      fontWeight: 600,
                      fontSize: 16,
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: `0 6px 24px ${c.primary}44`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Open Dashboard
                  </Link>

                  <a
                    href="#features"
                    className="landing-btn-outline landing-btn-outline-hero"
                    style={{
                      height: 56,
                      padding: '0 40px',
                      background: 'transparent',
                      color: c.onSurface,
                      borderRadius: 9999,
                      fontWeight: 600,
                      fontSize: 16,
                      border: `1px solid ${c.outlineVariant}`,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    Learn More
                  </a>
                </div>
              </div>

              <div style={{ position: 'relative', minHeight: 500 }} className="hidden-mobile">
                <div
                  className="hero-stack-card hero-card-main"
                  style={{
                    ...glassCard,
                    position: 'absolute',
                    top: 0,
                    right: 40,
                    width: 288,
                    padding: 32,
                    borderRadius: 24,
                    boxShadow: '0 30px 80px rgba(244,63,94,0.12)',
                    zIndex: 2,
                    border: '1px solid rgba(244,63,94,0.1)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: 'linear-gradient(135deg, rgba(244,63,94,0.15) 0%, rgba(244,63,94,0.05) 100%)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <span style={{ color: '#f43f5e', fontSize: 22 }}>💳</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: c.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Balance</span>
                  </div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 34, fontWeight: 900, color: c.onSurface, letterSpacing: '-0.03em' }}>$42,950.00</div>
                  <div style={{ fontSize: 13, color: '#f43f5e', marginTop: 8, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f43f5e', display: 'inline-block' }} />
                    Live Updates
                  </div>
                </div>

                <div
                  className="hero-stack-card hero-card-left"
                  style={{
                    ...glassCard,
                    position: 'absolute',
                    bottom: 40,
                    left: 0,
                    width: 256,
                    padding: 32,
                    borderRadius: 20,
                    boxShadow: '0 20px 60px rgba(244,63,94,0.1)',
                    zIndex: 3,
                    border: '1px solid rgba(244,63,94,0.05)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
                    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: c.onSurfaceVariant }}>
                      Salary Received
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 28, fontWeight: 700, color: c.onSurface }}>$8,400</div>
                    <div style={{ color: '#16a34a', fontWeight: 700, fontSize: 14, marginBottom: 4 }}>+12.5%</div>
                  </div>
                </div>

                <div
                  className="hero-stack-card hero-card-back"
                  style={{
                    position: 'absolute',
                    top: '25%',
                    right: -16,
                    background: c.surfaceContainerLowest,
                    padding: 32,
                    borderRadius: 24,
                    boxShadow: '0 40px 100px rgba(0,0,0,0.08)',
                    width: 320,
                    zIndex: 1,
                    border: '1px solid rgba(0,0,0,0.03)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                    <h4 style={{ margin: 0, fontWeight: 800, color: c.onSurface, fontSize: 15, letterSpacing: '-0.02em' }}>Portfolio Analytics</h4>
                    <span style={{ color: c.onSurfaceVariant, fontSize: 20 }}>⋯</span>
                  </div>
                  <div style={{ height: 128, display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 16 }}>
                    {[
                      { h: '50%', bg: '#f1f5f9' },
                      { h: '75%', bg: '#f43f5e' },
                      { h: '65%', bg: '#f1f5f9' },
                      { h: '100%', bg: '#10b981' },
                      { h: '60%', bg: '#f1f5f9' },
                    ].map((bar, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: bar.h,
                          background: bar.bg,
                          borderRadius: '6px 6px 0 0',
                          transition: 'opacity .2s',
                        }}
                      />
                    ))}
                  </div>
                  <p style={{ margin: 0, fontSize: 12, textAlign: 'center', color: c.onSurfaceVariant, fontWeight: 600 }}>
                    Projected growth <span style={{ color: '#10b981' }}>+18%</span> this quarter
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section
            id="features"
            ref={sectionRefs.features}
            style={{ backgroundColor: c.surfaceContainerLow }}
            className="section-padding"
          >
            <style>{`
              @media (max-width: 768px) {
                .features-grid > div {
                  transform: none !important;
                  box-shadow: none !important;
                }
              }
            `}</style>
            <div style={{ maxWidth: 1280, margin: '0 auto' }}>
              <div style={{ textAlign: 'center', marginBottom: 80 }}>
                <h2
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    fontWeight: 700,
                    color: c.onSurface,
                    letterSpacing: '-0.03em',
                    margin: '0 0 16px',
                  }}
                >
                  Dashboard-grade control, unlocked
                </h2>
                <p style={{ color: c.onSurfaceVariant, maxWidth: 600, margin: '0 auto', fontSize: 17, lineHeight: 1.7 }}>
                  Experience the full power of FinanceIQ directly behind your dashboard.
                </p>
              </div>

              <div className="features-grid">
                {[
                  {
                    icon: <Activity size={32} className="text-rose-500" />,
                    title: 'Smart Transactions',
                    body: 'Crystal-clear ledger with specialized Admin and Viewer permission views for total control.',
                  },
                  {
                    icon: <PieChart size={32} className="text-emerald-500" />,
                    title: 'AI Portfolio Insights',
                    body: 'Deep-dive into spending trends and automated categorization powered by your financial history.',
                  },
                  {
                    icon: <Zap size={32} className="text-violet-500" />,
                    title: 'Financial Command',
                    body: 'A centralized atmospheric dashboard designed to reveal the story hidden in your numbers.',
                  },
                ].map(f => (
                  <div
                    key={f.title}
                    className="feature-card-pop"
                    style={{
                      background: c.surfaceContainerLowest,
                      padding: 40,
                      borderRadius: 20,
                      cursor: 'default',
                    }}
                  >
                    <div style={{ marginBottom: 24 }}>{f.icon}</div>
                    <h3 style={{ fontFamily: "'Inter',sans-serif", fontSize: 20, fontWeight: 700, margin: '0 0 16px', color: c.onSurface }}>
                      {f.title}
                    </h3>
                    <p style={{ color: c.onSurfaceVariant, lineHeight: 1.7, fontSize: 14, margin: 0 }}>{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section style={{ backgroundColor: c.surface }} className="section-padding">
            <div
              style={{
                maxWidth: 1280,
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 64,
              }}
            >
              <div style={{ flex: '1 1 340px', position: 'relative', width: '100%', maxWidth: 500, margin: '0 auto' }}>
                <div
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    boxShadow: '0 30px 80px rgba(0,0,0,0.15)',
                    border: '1px solid rgba(255,255,255,0.20)',
                    background: c.inverseSurface,
                    padding: 24,
                  }}
                >
                  <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                    {['#ef4444', '#eab308', '#22c55e'].map(col => (
                      <div key={col} style={{ width: 12, height: 12, borderRadius: '50%', background: col }} />
                    ))}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 16 }}>
                    {[
                      { lbl: 'Income',   val: '+$5,200', col: '#10b981' },
                      { lbl: 'Expenses', val: '-$2,960', col: '#f43f5e' },
                      { lbl: 'Net',      val: '+$2,240', col: '#f43f5e' },
                    ].map(s => (
                      <div key={s.lbl} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '16px 14px' }}>
                        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 8px' }}>{s.lbl}</p>
                        <p style={{ color: s.col, fontSize: 18, fontWeight: 800, margin: 0 }}>{s.val}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: '20px 16px', height: 160, display: 'flex', alignItems: 'flex-end', gap: 10 }}>
                    {[55, 80, 45, 95, 65, 40, 72].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: `${h}%`,
                          borderRadius: '8px 8px 0 0',
                          background: i % 2 === 0
                            ? 'linear-gradient(to top, #f43f5e, #fb7185)'
                            : 'linear-gradient(to top, #10b981, #34d399)',
                          opacity: 0.85,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ marginTop: 16, background: 'rgba(244,63,94,0.12)', border: '1px solid rgba(244,63,94,0.2)', borderRadius: 16, padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 16 }}>📊</span>
                    <p style={{ margin: 0, fontSize: 12, color: '#fb7185', fontWeight: 600 }}>
                      Dining spend is <strong style={{ color: '#f43f5e' }}>12% lower</strong> than last month. Great job!
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    ...glassCard,
                    position: 'absolute',
                    bottom: -40,
                    right: -40,
                    padding: 32,
                    borderRadius: 20,
                    boxShadow: '0 20px 60px rgba(0,88,188,0.14)',
                    width: 256,
                    display: 'none',
                  }}
                  className="preview-badge"
                >
                  <div style={{ fontSize: 13, fontWeight: 700, color: c.onSurfaceVariant, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Monthly Savings</div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 32, fontWeight: 900, color: '#f43f5e' }}>+$2,240</div>
                  <div style={{ marginTop: 16, height: 8, background: '#f1f5f9', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ background: 'linear-gradient(90deg, #f43f5e, #fb7185)', height: '100%', width: '75%' }} />
                  </div>
                </div>
              </div>

              <div style={{ flex: '1 1 340px', display: 'flex', flexDirection: 'column', gap: 32, textAlign: 'center', alignItems: 'center' }} className="insights-content">
                <h2
                  style={{
                    fontFamily: "'Inter',sans-serif",
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.2,
                    color: c.onSurface,
                    margin: 0,
                  }}
                >
                  Master your portfolio<br />with precision insights
                </h2>
                <p style={{ color: c.onSurfaceVariant, fontSize: 18, lineHeight: 1.7, margin: 0 }}>
                  We transform raw transaction data into a curated visual story. No more hunting through spreadsheets — just pure insight.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    'Real-time spending classification',
                    'Month-over-month comparison',
                    'Predictive cashflow modeling',
                  ].map(b => (
                    <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 12, color: c.onSurface }}>
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: '50%',
                          background: 'rgba(244,63,94,0.12)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <span style={{ color: '#f43f5e', fontSize: 14, fontWeight: 900 }}>✓</span>
                      </div>
                      <span style={{ fontWeight: 500 }}>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/dashboard/insights"
                  className="landing-btn-primary"
                  style={{
                    height: 56,
                    padding: '0 40px',
                    background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                    color: 'white',
                    borderRadius: 9999,
                    fontWeight: 700,
                    fontSize: 16,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: `0 8px 24px rgba(244,63,94,0.34)`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    width: 'fit-content',
                    textDecoration: 'none',
                  }}
                >
                  Explore Insights <span>→</span>
                </Link>
              </div>
            </div>
          </section>

          <section id="pricing" ref={sectionRefs.pricing} style={{ padding: '80px 32px', backgroundColor: '#09090b', color: '#ffffff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(244,63,94,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />

            <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
              <div style={{
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.15)',
                fontSize: 11,
                fontWeight: 700,
                color: 'rgba(255,255,255,0.6)',
                marginBottom: 16,
                textTransform: 'uppercase',
                letterSpacing: '0.1em'
              }}>
                Pricing
              </div>
              <h2 style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                margin: '0 0 16px',
                color: '#ffffff',
                lineHeight: 1.15
              }}>
                Choose your financial speed.
              </h2>
              <p style={{
                maxWidth: 500,
                margin: '0 auto 60px',
                fontSize: 16,
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 1.5
              }}>
                Flexible plans designed to grow with your financial journey.
              </p>

              <div className="pricing-grid">
                <div
                  className="pricing-card"
                  style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 24,
                  padding: '32px 28px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                >
                  <div style={{ background: 'rgba(255,255,255,0.06)', padding: '4px 12px', borderRadius: 999, width: 'fit-content', fontSize: 11, fontWeight: 700, marginBottom: 24 }}>Personal</div>
                  <div style={{ fontSize: 36, fontWeight: 800, marginBottom: 4, color: '#ffffff' }}>Free</div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 32 }}>To discover our features</div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32, flex: 1 }}>
                    {['Unlimited Projects', 'Sync across devices', '20GB secure data'].map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: 9 }}>✓</span>
                        </div>
                        {feat}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/dashboard"
                    className="landing-btn-pricing"
                    style={{
                    height: 48,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: '#ffffff',
                    borderRadius: 12,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontSize: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none'
                  }}>
                    Learn more
                  </Link>
                </div>

                <div
                  className="pricing-card pricing-card--featured"
                  style={{
                  background: 'rgba(244,63,94,0.04)',
                  border: '2px solid #f43f5e',
                  borderRadius: 24,
                  padding: '32px 28px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 0 40px rgba(244,63,94,0.1)',
                  position: 'relative',
                  zIndex: 2,
                }}
                >
                  <div style={{
                    position: 'absolute',
                    top: -10,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                    padding: '4px 12px',
                    borderRadius: 99,
                    fontSize: 10,
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    Featured
                  </div>
                  <div style={{ background: 'rgba(244,63,94,0.15)', padding: '4px 12px', borderRadius: 999, width: 'fit-content', fontSize: 11, fontWeight: 700, marginBottom: 24, color: '#f43f5e' }}>Pro Plan</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 36, fontWeight: 800, color: '#ffffff' }}>$20</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>/mo</span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 32 }}>Deep-dive individual analysis</div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32, flex: 1 }}>
                    {['Everything in Free', '25 Team slots', 'AI Insights Engine', '50GB high-speed data'].map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid #f43f5e', color: '#f43f5e', background: 'rgba(244,63,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: 9, fontWeight: 900 }}>✓</span>
                        </div>
                        {feat}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/dashboard"
                    className="landing-btn-primary"
                    style={{
                    height: 48,
                    background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                    border: 'none',
                    color: '#ffffff',
                    borderRadius: 12,
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontSize: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none'
                  }}>
                    Try for free
                  </Link>
                </div>

                <div
                  className="pricing-card"
                  style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  borderRadius: 24,
                  padding: '32px 28px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                }}
                >
                  <div style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', padding: '4px 12px', borderRadius: 999, width: 'fit-content', fontSize: 11, fontWeight: 700, marginBottom: 24 }}>Enterprise</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 36, fontWeight: 800, color: '#ffffff' }}>$50</span>
                    <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>/mo</span>
                  </div>
                  <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 32 }}>Scaling with your team</div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32, flex: 1 }}>
                    {['Everything in Pro', 'Unlimited team members', 'Max analytics speed'].map(feat => (
                      <div key={feat} style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>
                        <div style={{ width: 18, height: 18, borderRadius: '50%', border: '1.5px solid #10b981', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ fontSize: 9, fontWeight: 900 }}>✓</span>
                        </div>
                        {feat}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/dashboard"
                    className="landing-btn-pricing"
                    style={{
                    height: 48,
                    background: '#ffffff',
                    color: '#000000',
                    borderRadius: 12,
                    border: 'none',
                    fontWeight: 800,
                    cursor: 'pointer',
                    fontSize: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none'
                  }}>
                    Get started
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="section-padding">
            <div
              style={{
                maxWidth: 900,
                margin: '0 auto',
                background: c.onBackground,
                borderRadius: 28,
                padding: 'clamp(64px, 8vw, 96px)',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
              className="landing-panel-card"
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  right: 0,
                  width: 256,
                  height: 256,
                  background: 'rgba(244,63,94,0.15)',
                  borderRadius: '50%',
                  filter: 'blur(100px)',
                  transform: 'translate(50%,-50%)',
                  pointerEvents: 'none',
                }}
              />
              <div style={{ position: 'relative', zIndex: 1 }}>
                <h2
                  style={{
                    fontFamily: "'Inter',sans-serif",
                    fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: c.surfaceBright,
                    margin: '0 0 24px',
                    lineHeight: 1.15,
                  }}
                >
                  Smarter financial decisions<br />start here
                </h2>
                <p
                  style={{
                    color: 'rgba(209,224,251,0.70)',
                    fontSize: 18,
                    marginBottom: 48,
                    maxWidth: 520,
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: 1.6,
                  }}
                >
                  Free to start — no account, no credit card. Open the dashboard and take control of your money today.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 24 }}>
                  <Link
                    to="/dashboard"
                    className="landing-btn-surface"
                    style={{
                      height: 56,
                      padding: '0 48px',
                      borderRadius: 9999,
                      fontWeight: 800,
                      fontSize: 16,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }}
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/dashboard"
                    className="landing-btn-ghost"
                    style={{
                      height: 56,
                      padding: '0 48px',
                      color: '#ffffff',
                      borderRadius: 9999,
                      fontWeight: 700,
                      fontSize: 16,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                  >
                    View Demo
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer
          style={{
            backgroundColor: c.surfaceContainerLow,
            borderTop: `1px solid ${c.outlineVariant}18`,
            padding: '64px 32px 32px',
          }}
        >
          <div
            style={{
              maxWidth: 1280,
              margin: '0 auto',
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1.5fr',
                gap: 40,
              }}
              className="footer-grid-redesign"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div
                  style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
                  onClick={() => navigate('/')}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                    }}
                  >
                    <Command size={16} color="white" />
                  </div>
                  <div style={{ fontFamily: "'Inter',sans-serif", fontSize: 20, fontWeight: 800, color: c.onSurface }}>
                    Finance<span style={{ color: '#f43f5e' }}>IQ</span>
                  </div>
                </div>
                <p style={{ color: c.onSurfaceVariant, fontSize: 13, lineHeight: 1.6, maxWidth: 240, margin: 0 }}>
                  Curating financial peace of mind through design and data engineering.
                </p>
                <div style={{ display: 'flex', gap: 16 }}>
                  {[Globe, Users, Code].map((Icon, i) => (
                    <Link key={i} to="/dashboard" style={{ color: c.outline, transition: 'color .2s' }} onMouseEnter={e => e.currentTarget.style.color = c.primary} onMouseLeave={e => e.currentTarget.style.color = c.outline}>
                      <Icon size={18} />
                    </Link>
                  ))}
                </div>
              </div>

              {[
                {
                  heading: 'Product',
                  links: [
                    { label: 'Dashboard', to: '/dashboard' },
                    { label: 'Transactions', to: '/dashboard/transactions' },
                    { label: 'Insights', to: '/dashboard/insights' },
                  ],
                },
                {
                  heading: 'Company',
                  links: [
                    { label: 'About Us', to: '/dashboard' },
                    { label: 'Security', to: '/dashboard' },
                    { label: 'Careers', to: '/dashboard' },
                  ],
                },
                {
                  heading: 'Legal',
                  links: [
                    { label: 'Privacy Policy', to: '/dashboard' },
                    { label: 'Terms of Use', to: '/dashboard' },
                    { label: 'Cookie Policy', to: '/dashboard' },
                  ],
                },
              ].map(col => (
                <div key={col.heading} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h4 style={{ fontWeight: 700, color: c.onSurface, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                    {col.heading}
                  </h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {col.links.map(l => (
                      <li key={l.label}>
                        <Link
                          to={l.to}
                          style={{ color: c.onSurfaceVariant, fontSize: 14, textDecoration: 'none', transition: 'color .2s' }}
                          onMouseEnter={e => (e.currentTarget.style.color = c.primary)}
                          onMouseLeave={e => (e.currentTarget.style.color = c.onSurfaceVariant)}
                        >
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h4 style={{ fontWeight: 700, color: c.onSurface, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>
                  Stay Updated
                </h4>
                <p style={{ color: c.onSurfaceVariant, fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                  Join our newsletter to get latest financial pulse.
                </p>
                <form
                  onSubmit={(e) => { e.preventDefault(); alert('Subscribed! (Demo only)'); }}
                  style={{ position: 'relative', marginTop: 8 }}
                >
                  <input
                    type="email"
                    placeholder="Enter email"
                    required
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      paddingRight: 48,
                      borderRadius: 12,
                      border: `1px solid ${c.outlineVariant}`,
                      background: c.surfaceBright,
                      fontSize: 13,
                      color: c.onSurface,
                      outline: 'none',
                    }}
                  />
                  <button
                    type="submit"
                    className="landing-btn-icon-pop"
                    style={{
                      position: 'absolute',
                      right: 8,
                      top: 6,
                      bottom: 6,
                      width: 32,
                      background: c.primary,
                      border: 'none',
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      cursor: 'pointer',
                    }}
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>

            <div
              style={{
                marginTop: 48,
                paddingTop: 24,
                borderTop: `1px solid ${c.outlineVariant}12`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: c.onSurfaceVariant,
                fontSize: 12,
              }}
              className="footer-bottom"
            >
              <div>© 2026 FinanceIQ. All rights reserved.</div>
              <div style={{ display: 'flex', gap: 24 }}>
                <span style={{ cursor: 'pointer' }} onMouseEnter={e => (e.currentTarget.style.color = c.primary)} onMouseLeave={e => (e.currentTarget.style.color = c.onSurfaceVariant)}>Status</span>
                <span style={{ cursor: 'pointer' }} onMouseEnter={e => (e.currentTarget.style.color = c.primary)} onMouseLeave={e => (e.currentTarget.style.color = c.onSurfaceVariant)}>Security</span>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
