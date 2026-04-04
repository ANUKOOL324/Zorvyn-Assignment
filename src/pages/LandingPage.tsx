import { Link, useNavigate } from 'react-router-dom';
import { Command, PieChart, Activity, Wallet, ShieldCheck, Zap } from 'lucide-react';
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

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Manrope:wght@400;500;600&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          backgroundColor: c.surface,
          color: c.onSurface,
          fontFamily: "'Manrope', sans-serif",
          overflowX: 'hidden',
        } as React.CSSProperties}
      >
        <nav
          style={{
            position: 'fixed',
            top: 0,
            width: '100%',
            zIndex: 50,
            background: 'rgba(255,255,255,0.70)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            boxShadow: '0 10px 40px rgba(26,43,60,0.05)',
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
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer"></div>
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
              <Link
                to="/dashboard"
                style={{
                  padding: '10px 28px',
                  fontSize: 14,
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                  color: 'white',
                  borderRadius: 9999,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'transform .2s, box-shadow .2s',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  boxShadow: '0 8px 20px rgba(244,63,94,0.3)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(0.96)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(244,63,94,0.4)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(244,63,94,0.3)';
                }}
              >
                Log in
              </Link>
              <Link
                to="/dashboard"
                style={{
                  padding: '10px 28px',
                  fontSize: 14,
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)',
                  color: 'onPrimary',
                  borderRadius: 9999,
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'transform .2s, box-shadow .2s',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  boxShadow: '0 8px 20px rgba(244,63,94,0.3)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(0.96)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(244,63,94,0.4)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(244,63,94,0.3)';
                }}
              >
                Get Started
              </Link>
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
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 0,
                background: `linear-gradient(135deg, ${c.surface} 0%, ${c.surfaceContainerLow} 100%)`,
                opacity: 0.5,
              }}
            />

            <div
              style={{
                maxWidth: 1280,
                margin: '0 auto',
                padding: '0 32px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 64,
                alignItems: 'center',
                position: 'relative',
                zIndex: 1,
              }}
              className="hero-grid"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
                <h1
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 'clamp(3rem, 5vw, 4.5rem)',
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
                      transition: 'transform .2s',
                      boxShadow: `0 6px 24px ${c.primary}44`,
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(0.95)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    Open Dashboard
                  </Link>

                  <Link
                    to="/dashboard"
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
                      transition: 'background .2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = c.surfaceContainerLowest)}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                  >
                    Learn More
                  </Link>
                </div>
              </div>

              <div style={{ position: 'relative', height: 500 }}>
                <div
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
                    transition: 'transform .3s',
                    border: '1px solid rgba(244,63,94,0.1)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-8px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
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
                    transition: 'transform .3s',
                    border: '1px solid rgba(244,63,94,0.05)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-8px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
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
                    transition: 'transform .3s',
                    border: '1px solid rgba(0,0,0,0.03)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-8px)')}
                  onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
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
            style={{ padding: '128px 32px', backgroundColor: c.surfaceContainerLow }}
          >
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

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32 }}>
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
                    style={{
                      background: c.surfaceContainerLowest,
                      padding: 40,
                      borderRadius: 20,
                      transition: 'box-shadow .3s, transform .3s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 60px rgba(244,63,94,0.12)';
                      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                      (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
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

          <section style={{ padding: '128px 32px', backgroundColor: c.surface }}>
            <div
              style={{
                maxWidth: 1280,
                margin: '0 auto',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 80,
              }}
            >
              <div style={{ flex: '1 1 420px', position: 'relative' }}>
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

              <div style={{ flex: '1 1 380px', display: 'flex', flexDirection: 'column', gap: 32 }}>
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
                  to="/dashboard"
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
                    transition: 'transform .2s, box-shadow .2s',
                    boxShadow: `0 8px 24px rgba(244,63,94,0.34)`,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    width: 'fit-content',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'scale(0.96)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(244,63,94,0.4)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(244,63,94,0.34)';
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

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
                gap: 24,
                alignItems: 'stretch'
              }}>
                <div style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.06)', 
                  borderRadius: 24, 
                  padding: '32px 28px', 
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform .3s, border-color .3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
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

                  <button style={{ height: 48, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#ffffff', borderRadius: 12, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s', fontSize: 14 }}>
                    Learn more
                  </button>
                </div>

                <div style={{ 
                  background: 'rgba(244,63,94,0.04)', 
                  border: '2px solid #f43f5e', 
                  borderRadius: 24, 
                  padding: '32px 28px', 
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 0 40px rgba(244,63,94,0.1)',
                  position: 'relative',
                  transform: 'scale(1.03)',
                  zIndex: 2,
                  transition: 'transform .3s, box-shadow .3s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'scale(1.05) translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 0 60px rgba(244,63,94,0.2)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 0 40px rgba(244,63,94,0.1)';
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

                  <button style={{ height: 48, background: 'linear-gradient(135deg, #f43f5e 0%, #be123c 100%)', border: 'none', color: '#ffffff', borderRadius: 12, fontWeight: 800, cursor: 'pointer', transition: 'transform 0.2s', fontSize: 14 }}>
                    Try for free
                  </button>
                </div>

                <div style={{ 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid rgba(255,255,255,0.06)', 
                  borderRadius: 24, 
                  padding: '32px 28px', 
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform .3s, border-color .3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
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

                  <button style={{ height: 48, background: '#ffffff', color: '#000000', borderRadius: 12, border: 'none', fontWeight: 800, cursor: 'pointer', transition: 'background 0.2s', fontSize: 14 }}>
                    Get started
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section style={{ padding: '128px 32px' }}>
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
                    style={{
                      height: 56,
                      padding: '0 48px',
                      background: '#ffffff',
                      color: '#0f172a',
                      borderRadius: 9999,
                      fontWeight: 800,
                      fontSize: 16,
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'transform .2s, box-shadow .2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    Get Started
                  </Link>
                  <Link
                    to="/dashboard"
                    style={{
                      height: 56,
                      padding: '0 48px',
                      background: 'transparent',
                      color: '#ffffff',
                      borderRadius: 9999,
                      fontWeight: 700,
                      fontSize: 16,
                      border: `1px solid rgba(255,255,255,0.2)`,
                      cursor: 'pointer',
                      transition: 'background .2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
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
            padding: '64px 32px',
            borderTop: `1px solid ${c.outlineVariant}18`,
          }}
        >
          <div
            style={{
              maxWidth: 1280,
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: '2fr 1fr 1fr 1fr',
              gap: 48,
            }}
            className="footer-grid"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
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
              <p style={{ color: c.onSurfaceVariant, fontSize: 14, lineHeight: 1.7, maxWidth: 260, margin: 0 }}>
                Curating financial peace of mind through design and data engineering.
              </p>
            </div>

            {[
              {
                heading: 'Platform',
                links: [
                  { label: 'Dashboard', to: '/dashboard' },
                  { label: 'Transactions', to: '/dashboard/transactions' },
                  { label: 'Insights', to: '/dashboard/insights' },
                ],
              },
              {
                heading: 'Company',
                links: [
                  { label: 'About Us', to: '/' },
                  { label: 'Security', to: '/' },
                  { label: 'Careers', to: '/' },
                ],
              },
              {
                heading: 'Support',
                links: [
                  { label: 'Help Center', to: '/' },
                  { label: 'Contact', to: '/' },
                  { label: 'Privacy', to: '/' },
                ],
              },
            ].map(col => (
              <div key={col.heading} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <h4 style={{ fontWeight: 700, color: c.onSurface, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', margin: 0 }}>
                  {col.heading}
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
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
          </div>

          <div
            style={{
              maxWidth: 1280,
              margin: '80px auto 0',
              paddingTop: 32,
              borderTop: `1px solid ${c.outlineVariant}12`,
              textAlign: 'center',
              color: c.onSurfaceVariant,
              fontSize: 14,
            }}
          >
            © 2026 FinanceIQ. All rights reserved.
          </div>
        </footer>

        <style>{`
          @media (max-width: 768px) {
            .hero-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
            .footer-grid { grid-template-columns: 1fr 1fr !important; }
            .hidden-mobile { display: none !important; }
            .preview-badge { display: none !important; }
          }
          @media (min-width: 768px) {
            .preview-badge { display: block !important; }
          }
        `}</style>
      </div>
    </>
  );
}
