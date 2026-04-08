import { type MouseEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  ChevronRight,
  Command,
  Lock,
  Menu,
  PieChart,
  ShieldCheck,
  TrendingUp,
  Wallet,
  X,
} from 'lucide-react';

const navItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'Insights', href: '#insights' },
  { label: 'Pricing', href: '#pricing' },
];

const heroStats = [
  { label: 'Tracked balance', value: '$42,950.00', tone: 'text-[#12b981]' },
  { label: 'Monthly spend', value: '$6,172.85', tone: 'text-[#ff7a2f]' },
  { label: 'Records synced', value: '72', tone: 'text-[#7b61ff]' },
];

const featureCards = [
  {
    icon: Wallet,
    title: 'Readable ledger',
    text: 'Transactions stay calm, searchable, and easy to filter across every screen size.',
    tone: 'text-[#ff3f67] bg-[#ff3f67]/10',
    bar: 'bg-[#ff3f67]',
  },
  {
    icon: PieChart,
    title: 'Spending clarity',
    text: 'Category breakdowns, trends, and takeaways work together instead of feeling scattered.',
    tone: 'text-[#12b981] bg-[#12b981]/10',
    bar: 'bg-[#12b981]',
  },
  {
    icon: BarChart3,
    title: 'Insight rhythm',
    text: 'Date ranges, totals, and patterns move quickly from dashboard to transactions to insights.',
    tone: 'text-[#7b61ff] bg-[#7b61ff]/10',
    bar: 'bg-[#7b61ff]',
  },
];

const workflowCards = [
  { label: 'Filter', value: 'Find the exact money movement fast.', metric: '72 records' },
  { label: 'Compare', value: 'Read inflow and outflow in the same view.', metric: '+18%' },
  { label: 'Adjust', value: 'Change date ranges without losing context.', metric: '1 click' },
];

const pricingCards = [
  {
    name: 'Starter',
    price: 'Free',
    text: 'For tracking everyday spending.',
    action: 'Open dashboard',
    to: '/dashboard',
  },
  {
    name: 'Focus',
    price: '$20',
    text: 'For deeper review and polished insights.',
    action: 'View insights',
    to: '/dashboard/insights',
    featured: true,
  },
  {
    name: 'Ledger',
    price: '$50',
    text: 'For full transaction control.',
    action: 'Review ledger',
    to: '/dashboard/transactions',
  },
];

const revealMotion = {
  initial: { opacity: 0, y: 34, scale: 0.985 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.22 },
  transition: { duration: 0.72, ease: [0.16, 1, 0.3, 1] },
};

const buttonClass =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#ff4067]/90 bg-[#ff3f67] px-6 font-black text-white no-underline shadow-[0_18px_42px_rgba(255,63,103,0.34)] transition duration-500 ease-out hover:-translate-y-1 hover:bg-[#ff2f5d] hover:shadow-[0_24px_54px_rgba(255,63,103,0.44)] active:-translate-y-px active:scale-[0.985]';

const ghostButtonClass =
  'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 font-black text-white no-underline transition duration-500 ease-out hover:-translate-y-1 hover:bg-white/20 hover:shadow-[0_18px_50px_rgba(0,0,0,0.24)] active:-translate-y-px active:scale-[0.985]';

export default function LandingPage() {
  const [navElevated, setNavElevated] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const handleScroll = () => setNavElevated(window.scrollY > 18);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const sections = navItems
      .map(item => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section));

    if (!sections.length) return;

    const updateActiveSection = () => {
      const anchorPoint = window.innerHeight * 0.38;
      const currentSection = sections.reduce((active, section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= anchorPoint ? section : active;
      }, sections[0]);

      setActiveSection(currentSection.id);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  const closeMobile = () => setMobileOpen(false);
  const handleSectionLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);

    if (!target) return;

    event.preventDefault();
    closeMobile();
    setActiveSection(href.slice(1));
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="min-h-screen overflow-x-hidden scroll-smooth bg-[#080a10] text-slate-900">
      <header
        className={`fixed inset-x-0 top-0 z-[2000] flex min-h-[76px] items-center justify-between gap-6 border-b px-[clamp(18px,4vw,58px)] py-4 text-white transition-all duration-500 ${
          navElevated
            ? 'border-white/10 bg-[#0a0c14]/90 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-lg'
            : 'border-transparent bg-[#080a10]/0'
        }`}
      >
        <a className={`inline-flex items-center gap-3 text-[1.05rem] font-black tracking-[0.16em] text-white no-underline transition-opacity duration-500 ${navElevated ? '' : 'opacity-80'}`} href="#overview" onClick={closeMobile}>
          <span className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-white/30 bg-white/10">
            <Command size={20} strokeWidth={2.4} />
          </span>
          <span>FinanceIQ</span>
        </a>

        <nav className={`relative hidden flex-1 items-center justify-center gap-[clamp(18px,4vw,58px)] transition-opacity duration-500 lg:flex ${navElevated ? '' : 'opacity-80'}`} aria-label="Landing navigation">
          {navItems.map(item => {
            const id = item.href.slice(1);
            return (
              <a
                className={`relative text-[0.98rem] font-extrabold no-underline transition-colors duration-500 ${
                  activeSection === id ? 'text-white' : 'text-white/85 hover:text-white'
                }`}
                key={item.href}
                href={item.href}
                onClick={event => handleSectionLinkClick(event, item.href)}
              >
                {item.label}
                {activeSection === id && (
                  <motion.span
                    className="pointer-events-none absolute -bottom-2.5 -left-[9px] h-px w-[calc(100%+18px)] rounded-full bg-gradient-to-r from-[#ff3f67] via-[#ff7a2f] to-[#12b981] shadow-[0_0_14px_rgba(255,63,103,0.32)]"
                    layoutId="landing-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                    aria-hidden
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className={`hidden transition-opacity duration-500 lg:flex ${navElevated ? '' : 'opacity-80'}`}>
          <Link className={`${buttonClass} min-h-11 px-5`} to="/dashboard">
            Get started
          </Link>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/20 bg-white/10 text-white lg:hidden"
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(current => !current)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-x-4 top-[74px] z-[1990] grid gap-1.5 rounded-lg border border-white/10 bg-[#0a0c14]/95 p-3.5 text-white shadow-[0_24px_70px_rgba(0,0,0,0.36)] backdrop-blur-lg lg:hidden"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.985 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            {navItems.map(item => (
              <a
                className="rounded-lg px-3 py-3.5 font-extrabold text-white no-underline transition hover:bg-white/10"
                key={item.href}
                href={item.href}
                onClick={event => handleSectionLinkClick(event, item.href)}
              >
                {item.label}
              </a>
            ))}
            <Link className="rounded-lg px-3 py-3.5 font-extrabold text-white no-underline transition hover:bg-white/10" to="/dashboard" onClick={closeMobile}>
              Get started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <section
        id="overview"
        className="relative grid min-h-[min(820px,100svh)] grid-cols-1 items-center gap-[clamp(24px,6vw,96px)] bg-[linear-gradient(180deg,rgba(8,10,16,0.28)_0%,rgba(8,10,16,0.72)_58%,rgba(8,10,16,0.94)_100%),url('/hero-bg.png')] bg-cover bg-center px-[clamp(18px,5vw,76px)] pb-16 pt-28 text-white lg:grid-cols-[minmax(0,1fr)_minmax(300px,460px)] lg:pb-24 lg:pt-32"
      >
        <motion.div className="relative z-10" {...revealMotion}>
          <p className="mb-5 inline-flex max-w-full items-center rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-white/80">Personal finance workspace</p>
          <h1 className="m-0 max-w-[840px] text-[clamp(3.1rem,7vw,7.2rem)] font-black leading-[0.92] tracking-[-0.07em] text-white">Finance that stays readable.</h1>
          <p className="mt-6 max-w-[660px] text-[clamp(1.05rem,2vw,1.35rem)] font-semibold leading-8 text-white/80">
            Track transactions, compare spending, and read your money patterns without the dashboard turning noisy.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 max-sm:flex-col">
            <Link className={buttonClass} to="/dashboard">
              Open dashboard
              <ArrowRight size={18} />
            </Link>
            <a className={ghostButtonClass} href="#features" onClick={event => handleSectionLinkClick(event, '#features')}>
              Explore features
            </a>
          </div>
        </motion.div>

        <motion.div className="relative z-10 w-full rounded-lg border border-white/20 bg-white/15 p-[clamp(22px,4vw,34px)] text-white shadow-[0_32px_90px_rgba(0,0,0,0.38)] backdrop-blur-2xl lg:ml-auto lg:max-w-[460px]" {...revealMotion}>
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-white/70">Live overview</span>
            <Activity size={18} />
          </div>
          <div className="mt-8">
            <span className="block text-sm font-extrabold text-white/65">Total balance</span>
            <strong className="mt-2 block text-[clamp(2.4rem,5vw,4rem)] font-black leading-none tracking-[-0.06em]">$42,950.00</strong>
          </div>
          <div className="mt-8 grid h-[170px] grid-cols-5 items-end gap-3.5" aria-hidden="true">
            <span className="block h-[44%] rounded-t-lg bg-white/25" />
            <span className="block h-[72%] rounded-t-lg bg-[#ff3f67]" />
            <span className="block h-[58%] rounded-t-lg bg-white/25" />
            <span className="block h-[88%] rounded-t-lg bg-[#12b981]" />
            <span className="block h-[54%] rounded-t-lg bg-white/25" />
          </div>
          <div className="mt-6 flex items-center gap-3 font-extrabold text-white/80">
            <TrendingUp className="text-[#12b981]" size={16} />
            <span>Income is 18% above the previous period.</span>
          </div>
        </motion.div>

        <motion.div className="relative z-10 grid gap-3.5 lg:col-span-2 lg:grid-cols-3" {...revealMotion}>
          {heroStats.map(stat => (
            <div className="rounded-lg border border-white/15 bg-[#080a10]/60 p-5 backdrop-blur-lg" key={stat.label}>
              <span className="block text-xs font-black uppercase tracking-[0.16em] text-white/60">{stat.label}</span>
              <strong className={`mt-2.5 block text-[clamp(1.5rem,3vw,2.5rem)] font-black leading-none tracking-[-0.05em] ${stat.tone}`}>{stat.value}</strong>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="features" className="flex min-h-svh flex-col justify-center bg-[#f4f6f8] px-[clamp(18px,5vw,76px)] py-[clamp(64px,7vw,96px)]">
        <motion.div className="mx-auto mb-[clamp(26px,4vw,46px)] max-w-[780px] text-center max-md:text-left" {...revealMotion}>
          <p className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#ff3f67]">Built for the daily check-in</p>
          <h2 className="m-0 text-[clamp(2.2rem,4.7vw,4.5rem)] font-black leading-none tracking-[-0.06em] text-[#101827]">Clean controls, calmer decisions.</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[clamp(1rem,1.7vw,1.16rem)] font-semibold leading-7 text-[#5d6677]">
            The same design language carries through the dashboard, transaction ledger, and insight page.
          </p>
        </motion.div>

        <div className="mx-auto grid w-full max-w-[1280px] gap-5 lg:grid-cols-3">
          {featureCards.map(feature => {
            const Icon = feature.icon;
            return (
              <motion.article className="group relative flex min-h-[252px] flex-col overflow-hidden rounded-lg border border-slate-900/10 bg-white p-[clamp(24px,3vw,32px)] shadow-[0_22px_60px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-2.5 hover:border-[#ff3f67]/25 hover:shadow-[0_30px_70px_rgba(15,23,42,0.14)]" key={feature.title} {...revealMotion}>
                <span className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-20 opacity-0 transition duration-500 group-hover:scale-x-100 group-hover:opacity-100 ${feature.bar}`} />
                <span className={`grid h-[58px] w-[58px] place-items-center rounded-lg ${feature.tone}`}>
                  <Icon size={24} />
                </span>
                <h3 className="mt-7 text-[clamp(1.4rem,2.2vw,2rem)] font-black leading-tight tracking-[-0.04em] text-[#101827]">{feature.title}</h3>
                <p className="mt-3.5 text-base font-semibold leading-7 text-[#5d6677]">{feature.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section id="insights" className="flex min-h-svh items-center bg-gradient-to-b from-white to-[#f4f6f8] px-[clamp(18px,5vw,76px)] py-[clamp(44px,5vw,68px)]">
        <motion.div className="mx-auto grid w-full max-w-[1280px] items-center gap-[clamp(22px,3.2vw,44px)] overflow-hidden rounded-lg border border-slate-900/10 bg-gradient-to-br from-white to-[#f7f9fc] p-[clamp(20px,3.6vw,42px)] shadow-[0_22px_60px_rgba(15,23,42,0.08)] lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,1.1fr)]" {...revealMotion}>
          <div>
            <p className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#ff3f67]">Insight flow</p>
            <h2 className="m-0 text-[clamp(2rem,3.7vw,3.55rem)] font-black leading-none tracking-[-0.06em] text-[#101827]">From raw records to a useful pattern.</h2>
            <p className="mt-4 max-w-[560px] text-[clamp(1rem,1.7vw,1.16rem)] font-semibold leading-7 text-[#5d6677]">
              FinanceIQ keeps the important parts in view: what came in, what went out, and which category changed the story.
            </p>
            <Link className="mt-5 inline-flex items-center gap-2 font-black text-[#ff3f67] no-underline transition hover:translate-x-1 hover:text-[#101827]" to="/dashboard/insights">
              View insights
              <ChevronRight size={18} />
            </Link>
          </div>

          <div className="rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,63,103,0.16),transparent_34%),linear-gradient(145deg,#101827_0%,#080a10_100%)] p-[clamp(14px,2vw,18px)] text-white shadow-[0_30px_90px_rgba(15,23,42,0.26)]">
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ['Net movement', '+$44,208.32', 'text-[#12b981]'],
                ['Highest spend', 'Rent', 'text-white'],
              ].map(([label, value, color]) => (
                <div className="rounded-lg border border-white/10 bg-white/5 p-3.5" key={label}>
                  <span className="block text-xs font-black uppercase tracking-[0.18em] text-white/55">{label}</span>
                  <strong className={`mt-2 block overflow-wrap-anywhere text-[clamp(1.05rem,1.7vw,1.45rem)] font-black leading-none tracking-[-0.04em] ${color}`}>{value}</strong>
                </div>
              ))}
            </div>

            <div className="mt-3 grid min-h-[104px] grid-cols-6 items-end gap-2 rounded-lg border border-white/10 bg-white/5 p-3.5" aria-hidden="true">
              <span className="block h-[42%] min-h-5 rounded-t-lg bg-white/15" />
              <span className="block h-[58%] min-h-5 rounded-t-lg bg-white/15" />
              <span className="block h-[74%] min-h-5 rounded-t-lg bg-[#ff3f67]" />
              <span className="block h-[50%] min-h-5 rounded-t-lg bg-white/15" />
              <span className="block h-[88%] min-h-5 rounded-t-lg bg-[#12b981]" />
              <span className="block h-[66%] min-h-5 rounded-t-lg bg-[#7b61ff]" />
            </div>

            <div className="mt-3 grid gap-2.5 lg:grid-cols-3">
              {workflowCards.map(item => (
                <div className="rounded-lg border border-white/10 bg-white/5 p-3 transition duration-500 hover:-translate-y-2 hover:bg-white/10" key={item.label}>
                  <span className="block text-xs font-black uppercase tracking-[0.18em] text-white/55">{item.label}</span>
                  <strong className="mt-2 block text-sm font-black leading-5 text-white">{item.value}</strong>
                  <small className="mt-2 inline-flex rounded-lg border border-[#12b981]/25 bg-[#12b981]/10 px-2 py-1 text-xs font-black text-[#12b981]">{item.metric}</small>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="bg-[#f4f6f8] px-[clamp(18px,5vw,76px)] py-[clamp(70px,9vw,128px)]">
        <motion.div className="mx-auto grid max-w-[1280px] items-center gap-7 rounded-lg border border-slate-900/10 bg-white p-[clamp(28px,6vw,68px)] shadow-[0_22px_60px_rgba(15,23,42,0.08)] lg:grid-cols-[minmax(0,1fr)_minmax(260px,420px)]" {...revealMotion}>
          <div>
            <p className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#ff3f67]">Responsive by default</p>
            <h2 className="m-0 text-[clamp(2.2rem,5vw,5rem)] font-black leading-none tracking-[-0.06em] text-[#101827]">Desktop polish, mobile control.</h2>
            <p className="mt-5 text-[clamp(1rem,1.7vw,1.16rem)] font-semibold leading-7 text-[#5d6677]">
              Cards, dropdowns, date ranges, and summaries are designed to stay inside the screen instead of spilling over.
            </p>
          </div>
          <div className="grid gap-3.5">
            <span className="flex min-h-[62px] items-center gap-3 rounded-lg border border-slate-900/10 bg-[#f7f9fc] px-4 py-4 font-black text-[#101827]">
              <ShieldCheck className="shrink-0 text-[#12b981]" size={18} />
              Admin and viewer modes
            </span>
            <span className="flex min-h-[62px] items-center gap-3 rounded-lg border border-slate-900/10 bg-[#f7f9fc] px-4 py-4 font-black text-[#101827]">
              <Lock className="shrink-0 text-[#12b981]" size={18} />
              Stable layout on small screens
            </span>
          </div>
        </motion.div>
      </section>

      <section id="pricing" className="flex min-h-svh flex-col justify-center bg-white px-[clamp(18px,5vw,76px)] py-[clamp(64px,7vw,92px)]">
        <motion.div className="mx-auto mb-[clamp(24px,4vw,42px)] max-w-[780px] text-center max-md:text-left" {...revealMotion}>
          <p className="mb-5 inline-flex rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#ff3f67]">Start simple</p>
          <h2 className="m-0 text-[clamp(2.2rem,4.6vw,4.35rem)] font-black leading-none tracking-[-0.06em] text-[#101827]">Pick the view you need.</h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[clamp(1rem,1.7vw,1.16rem)] font-semibold leading-7 text-[#5d6677]">Open the app where your work starts: dashboard, insights, or transactions.</p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-3">
          {pricingCards.map(plan => (
            <motion.article className={`flex min-h-[252px] flex-col overflow-hidden rounded-lg border p-[clamp(22px,3vw,30px)] shadow-[0_22px_60px_rgba(15,23,42,0.08)] transition duration-500 hover:-translate-y-2.5 hover:border-[#ff3f67]/25 hover:shadow-[0_30px_70px_rgba(15,23,42,0.14)] ${plan.featured ? 'border-[#ff3f67]/40 bg-[#101827] text-white shadow-[0_34px_86px_rgba(16,24,39,0.2)]' : 'border-slate-900/10 bg-white text-[#101827]'}`} key={plan.name} {...revealMotion}>
              <span className="text-xs font-black uppercase tracking-[0.18em] text-[#ff3f67]">{plan.name}</span>
              <strong className={`mt-6 text-[clamp(2rem,3.8vw,3.15rem)] font-black leading-none tracking-[-0.04em] ${plan.featured ? 'text-white' : 'text-[#101827]'}`}>{plan.price}</strong>
              <p className={`mt-3.5 font-semibold leading-7 ${plan.featured ? 'text-white' : 'text-[#5d6677]'}`}>{plan.text}</p>
              <Link className={`mt-7 inline-flex w-fit items-center gap-2 font-black no-underline ${plan.featured ? 'text-white' : 'text-[#ff3f67]'}`} to={plan.to}>
                {plan.action}
                <ArrowRight size={17} />
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#080a10] px-[clamp(18px,5vw,76px)] py-[clamp(70px,9vw,128px)]">
        <motion.div className="mx-auto max-w-[1180px] rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(255,63,103,0.22),rgba(18,185,129,0.14)),#101827] p-[clamp(30px,7vw,86px)] text-center text-white shadow-[0_22px_60px_rgba(15,23,42,0.08)]" {...revealMotion}>
          <p className="mb-5 inline-flex rounded-lg border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-black uppercase tracking-[0.18em] text-white/80">Ready when you are</p>
          <h2 className="mb-8 text-[clamp(2.2rem,5vw,5rem)] font-black leading-none tracking-[-0.06em] text-white">Open your financial workspace.</h2>
          <Link className={buttonClass} to="/dashboard">
            Go to dashboard
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      <footer className="border-t border-white/10 bg-[#080a10] px-[clamp(18px,5vw,76px)] py-8 text-white sm:py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-[380px]">
            <div className="inline-flex items-center gap-3 text-[1.05rem] font-black tracking-[0.16em] text-white">
              <span className="grid h-[38px] w-[38px] place-items-center rounded-lg border border-white/20 bg-white/10">
                <Command size={20} strokeWidth={2.4} />
              </span>
              <span>FinanceIQ</span>
            </div>
            <p className="mt-4 text-sm font-semibold leading-6 text-white/65">
              A calmer way to track spending, read patterns, and stay close to what your money is doing.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[auto_auto] lg:gap-12">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Explore</h3>
              <div className="mt-4 grid gap-3">
                {navItems.map(item => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={event => handleSectionLinkClick(event, item.href)}
                    className="text-sm font-semibold text-white/72 no-underline transition hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.18em] text-white/45">Open App</h3>
              <div className="mt-4 grid gap-3">
                <Link className="text-sm font-semibold text-white/72 no-underline transition hover:text-white" to="/dashboard">
                  Dashboard
                </Link>
                <Link className="text-sm font-semibold text-white/72 no-underline transition hover:text-white" to="/dashboard/transactions">
                  Transactions
                </Link>
                <Link className="text-sm font-semibold text-white/72 no-underline transition hover:text-white" to="/dashboard/insights">
                  Insights
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-[1280px] flex-col gap-3 border-t border-white/10 pt-5 text-xs font-semibold text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>FinanceIQ</p>
          <p>Built for a cleaner daily money check-in.</p>
        </div>
      </footer>
    </main>
  );
}
