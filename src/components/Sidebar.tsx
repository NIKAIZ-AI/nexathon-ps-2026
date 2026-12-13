import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  CalendarClock,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Cpu,
  FileText,
  Flame,
  Home,
  Info,
  Layers,
  Menu,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { PROBLEM_STATEMENTS } from '../data/problemStatements';
import {
  getDomainSummaries,
  loadSidebarCollapsed,
  saveSidebarCollapsed,
  type GraphicsQuality,
} from '../utils/portalLogic';
import { siteConfig } from '../config/siteConfig';
import { NexathonMonogram } from './DomainIllustrations';
import { useMotionPreferences } from './MotionPreferences';
import { useGraphicsQuality } from './GraphicsQualityContext';

interface SidebarProps {
  bookmarkCount: number;
}

interface NavItem {
  to: string;
  label: string;
  shortLabel?: string;
  icon: typeof Home;
  badge?: string | number;
  matchPrefix?: boolean;
  hasDomainSubmenu?: boolean;
}

export function Sidebar({ bookmarkCount }: SidebarProps) {
  const location = useLocation();
  const { prefersReducedMotion, toggleReducedMotion } = useMotionPreferences();
  const { quality, setQuality } = useGraphicsQuality();

  const [collapsed, setCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? loadSidebarCollapsed() : false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);
  const [domainsExpanded, setDomainsExpanded] = useState<boolean>(() =>
    location.pathname.startsWith('/domains'),
  );
  const [hoveredTooltip, setHoveredTooltip] = useState<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const domains = useMemo(() => getDomainSummaries(PROBLEM_STATEMENTS), []);

  useEffect(() => {
    saveSidebarCollapsed(collapsed);
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (location.pathname.startsWith('/domains')) {
      setDomainsExpanded(true);
    }
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems: NavItem[] = [
    { to: '/', label: 'Home', icon: Home },
    {
      to: '/challenges',
      label: 'All Problem Statements',
      shortLabel: 'All 30 PS',
      icon: Layers,
      badge: 30,
      matchPrefix: true,
    },
    {
      to: '/domains',
      label: 'Explore Domains',
      icon: Compass,
      badge: domains.length,
      matchPrefix: true,
      hasDomainSubmenu: true,
    },
    { to: '/medium', label: 'Medium Challenges', icon: Zap, badge: 20 },
    { to: '/hard', label: 'Hard Challenges', icon: Flame, badge: 10 },
    { to: '/software', label: 'Software Challenges', icon: Code2, badge: 24 },
    { to: '/hardware', label: 'Hardware + Software', icon: Cpu, badge: 6 },
    {
      to: '/saved',
      label: 'Saved Challenges',
      icon: Bookmark,
      badge: bookmarkCount,
    },
    { to: '/pdf-library', label: 'PDF Library', icon: FileText },
    { to: '/event', label: 'Event Details', icon: CalendarClock },
    { to: '/guidelines', label: 'Guidelines', icon: ShieldCheck },
    { to: '/about', label: 'About Techverse', icon: Info },
  ];

  const isActiveRoute = (item: NavItem) => {
    if (item.to === '/') return location.pathname === '/';
    if (item.to === '/challenges') {
      return (
        location.pathname === '/challenges' ||
        location.pathname.startsWith('/challenges/')
      );
    }
    if (item.matchPrefix) {
      return location.pathname.startsWith(item.to);
    }
    return location.pathname === item.to;
  };

  const renderNavContent = (isMobileDrawer: boolean) => {
    const isCompact = !isMobileDrawer && collapsed;

    return (
      <div className="flex h-full flex-col justify-between overflow-hidden">
        {/* Top Brand + Collapse */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-4">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2"
            aria-label="NEXATHON 2026 Home"
          >
            <NexathonMonogram className="h-9 w-9 shrink-0" />
            {!isCompact && (
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-extrabold tracking-tight text-[#FFFFFF]">
                  {siteConfig.eventName}
                </p>
                <p className="truncate font-mono-tech text-[10px] tracking-wider text-[#B794F6] uppercase">
                  {siteConfig.organiser}
                </p>
              </div>
            )}
          </Link>

          {!isMobileDrawer ? (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#050507] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/60 hover:text-[#FFFFFF]"
            >
              {collapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#050507] text-[#FFFFFF]"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Main Portal Navigation"
          className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActiveRoute(item);
            const showTooltip = isCompact && hoveredTooltip === item.to;

            return (
              <div key={item.to} className="relative">
                <div className="flex items-center gap-1">
                  <Link
                    to={item.to}
                    onMouseEnter={() => isCompact && setHoveredTooltip(item.to)}
                    onMouseLeave={() => setHoveredTooltip(null)}
                    onFocus={() => isCompact && setHoveredTooltip(item.to)}
                    onBlur={() => setHoveredTooltip(null)}
                    aria-current={active ? 'page' : undefined}
                    aria-label={item.label}
                    className={`group relative flex flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all duration-150 ${
                      isCompact ? 'justify-center px-0' : ''
                    } ${
                      active
                        ? 'text-[#FFFFFF]'
                        : 'text-[#A1A1AA] hover:translate-x-0.5 hover:bg-white/[0.04] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion
                            ? undefined
                            : isMobileDrawer
                              ? 'mobile-nav-pill'
                              : 'desktop-nav-pill'
                        }
                        className="absolute inset-0 rounded-xl border border-[#8B5CF6]/60 bg-[#8B5CF6]/18 shadow-[0_0_18px_rgba(139,92,246,0.22)]"
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                      />
                    )}
                    <Icon
                      aria-hidden="true"
                      className={`relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                        active
                          ? item.to === '/hard'
                            ? 'text-[#FF244F]'
                            : 'text-[#B794F6]'
                          : 'text-[#A1A1AA] group-hover:text-[#B794F6]'
                      }`}
                    />
                    {!isCompact && (
                      <>
                        <span className="relative z-10 flex-1 truncate">
                          {item.label}
                        </span>
                        {item.badge !== undefined && (
                          <span
                            className={`relative z-10 rounded-md px-1.5 py-0.5 font-mono-tech text-[10px] ${
                              item.to === '/hard'
                                ? 'bg-[#FF244F]/20 text-[#FF244F]'
                                : item.to === '/saved' && Number(item.badge) > 0
                                  ? 'bg-[#8B5CF6]/25 text-[#FFFFFF]'
                                  : 'bg-white/5 text-[#A1A1AA]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}
                  </Link>

                  {!isCompact && item.hasDomainSubmenu && (
                    <button
                      type="button"
                      onClick={() => setDomainsExpanded((e) => !e)}
                      aria-expanded={domainsExpanded}
                      aria-label={
                        domainsExpanded
                          ? 'Collapse domain submenu'
                          : 'Expand domain submenu'
                      }
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#050507] text-[#A1A1AA] hover:border-[#8B5CF6]/50 hover:text-[#FFFFFF]"
                    >
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          domainsExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  )}
                </div>

                {/* Tooltip in Collapsed Desktop Mode */}
                {showTooltip && (
                  <div
                    role="tooltip"
                    className="pointer-events-none fixed left-[84px] z-50 -translate-y-8 whitespace-nowrap rounded-lg border border-[#8B5CF6]/50 bg-[#0D0B14] px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] shadow-xl"
                  >
                    {item.label}
                    {item.badge !== undefined ? ` (${item.badge})` : ''}
                  </div>
                )}

                {/* Expandable Domain Submenu */}
                {!isCompact && item.hasDomainSubmenu && (
                  <AnimatePresence initial={false}>
                    {domainsExpanded && (
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={
                          prefersReducedMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.2 }}
                        className="mt-1 ml-3 overflow-hidden border-l border-white/10 pl-2.5"
                      >
                        <div className="max-h-56 space-y-0.5 overflow-y-auto py-1 pr-1">
                          {domains.map((dom) => {
                            const domPath = `/domains/${dom.slug}`;
                            const domActive = location.pathname === domPath;
                            return (
                              <Link
                                key={dom.slug}
                                to={domPath}
                                className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${
                                  domActive
                                    ? 'bg-[#8B5CF6]/20 font-semibold text-[#FFFFFF]'
                                    : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-[#FFFFFF]'
                                }`}
                              >
                                <span className="truncate">{dom.name}</span>
                                <span className="font-mono-tech text-[10px] text-[#B794F6]">
                                  {dom.total}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Preferences: Graphics Quality + Motion */}
        <div className="border-t border-white/10 p-3">
          {!isCompact ? (
            <div className="space-y-2.5">
              <div>
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B5CF6]" />
                    <span>Graphics Quality</span>
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="3D Graphics Quality"
                  className="grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-[#050507] p-1"
                >
                  {(
                    [
                      { id: 'cinematic', label: 'Cine' },
                      { id: 'balanced', label: 'Bal' },
                      { id: 'performance', label: 'Perf' },
                    ] as const
                  ).map((opt) => {
                    const active = quality === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setQuality(opt.id as GraphicsQuality)}
                        className={`rounded-md py-1 text-[10px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#8B5CF6] text-[#FFFFFF]'
                            : 'text-[#A1A1AA] hover:text-[#FFFFFF]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={toggleReducedMotion}
                aria-pressed={prefersReducedMotion}
                className="flex min-h-[36px] w-full items-center justify-between rounded-lg border border-white/10 bg-[#050507] px-3 py-1.5 text-[11px] font-medium text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-[#FFFFFF]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#B794F6]" />
                  <span>Motion</span>
                </span>
                <span className="font-mono-tech text-[#FFFFFF]">
                  {prefersReducedMotion ? 'Reduced' : 'Full'}
                </span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-label={`Motion mode: ${prefersReducedMotion ? 'Reduced' : 'Full'}`}
              title={`Motion: ${prefersReducedMotion ? 'Reduced' : 'Full'}`}
              className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#050507] text-[#B794F6] hover:border-[#8B5CF6]/60"
            >
              <Sparkles className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Permanent Collapsible Sidebar */}
      <aside
        aria-label="Primary Sidebar Navigation"
        className={`no-print sticky top-0 z-40 hidden h-screen shrink-0 border-r border-white/10 bg-[#0D0B14]/92 backdrop-blur-md transition-[width] duration-250 ease-out lg:block ${
          collapsed ? 'w-[76px]' : 'w-[272px]'
        }`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Top Bar */}
      <header className="no-print sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#050507]/92 px-4 backdrop-blur-md lg:hidden">
        <Link to="/" className="flex items-center gap-2.5">
          <NexathonMonogram className="h-8 w-8" />
          <div>
            <span className="block font-display text-sm font-extrabold tracking-tight text-[#FFFFFF]">
              {siteConfig.eventName}
            </span>
            <span className="block font-mono-tech text-[10px] text-[#B794F6]">
              {siteConfig.organiser}
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/saved"
            aria-label={`Saved challenges (${bookmarkCount})`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#0D0B14] px-2.5 py-1.5 text-xs font-semibold text-[#FFFFFF]"
          >
            <Bookmark className="h-3.5 w-3.5 text-[#FF244F]" />
            <span className="font-mono-tech">{bookmarkCount}</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#0D0B14] text-[#FFFFFF]"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Animated Swipe Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-black/75"
              aria-hidden="true"
            />
            <motion.aside
              initial={prefersReducedMotion ? false : { x: '-100%' }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: '-100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                const startX = touchStartXRef.current;
                const endX = e.changedTouches[0]?.clientX ?? null;
                if (startX !== null && endX !== null && endX - startX < -55) {
                  setMobileOpen(false);
                }
                touchStartXRef.current = null;
              }}
              aria-label="Mobile Navigation Drawer"
              className="relative z-10 h-full w-[290px] max-w-[85vw] border-r border-white/15 bg-[#0D0B14]"
            >
              {renderNavContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
