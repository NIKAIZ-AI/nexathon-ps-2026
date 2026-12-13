import { lazy, Suspense, useEffect, useState } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { motion, useMotionValue } from 'motion/react';
import {
  loadBookmarks,
  saveBookmarks,
  toggleCompareSelection,
} from './utils/portalLogic';
import {
  MotionPreferencesProvider,
  useMotionPreferences,
} from './components/MotionPreferences';
import { GraphicsQualityProvider } from './components/GraphicsQualityContext';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { IntroOverlay } from './components/IntroOverlay';
import { HomePage } from './pages/HomePage';
import { ChallengesPage } from './pages/ChallengesPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ChallengeDetail = lazy(() => import('./components/ChallengeDetail'));
const DomainsPage = lazy(() => import('./pages/DomainsPage'));
const DomainDetailPage = lazy(() => import('./pages/DomainDetailPage'));
const CategoryTrackPage = lazy(() => import('./pages/CategoryTrackPage'));
const SavedChallengesPage = lazy(() => import('./pages/SavedChallengesPage'));
const PdfLibraryPage = lazy(() => import('./pages/PdfLibraryPage'));
const EventDetailsPage = lazy(() => import('./pages/EventDetailsPage'));
const GuidelinesPage = lazy(() => import('./pages/GuidelinesPage'));
const AboutTechversePage = lazy(() => import('./pages/AboutTechversePage'));

function RouteLoadingFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="h-52 rounded-2xl border border-white/10 bg-[#0D0B14]/70 p-8">
        <p className="font-mono-tech text-xs text-[#B794F6]">
          Loading portal module…
        </p>
      </div>
    </div>
  );
}

function ScrollProgress() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const page = document.scrollingElement;
    if (!page) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = page.scrollHeight - page.clientHeight;
      progress.set(range > 0 ? Math.min(1, Math.max(0, page.scrollTop / range)) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    observer?.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [progress]);

  return (
    <motion.div
      aria-hidden="true"
      className="nexa-scroll-progress no-print pointer-events-none fixed inset-x-0 top-0 z-[45] h-0.5 origin-left"
      style={{ scaleX: progress }}
    />
  );
}

function AppShell() {
  const location = useLocation();
  const { prefersReducedMotion } = useMotionPreferences();
  const [bookmarks, setBookmarks] = useState<string[]>(() => loadBookmarks());
  const [compareIds, setCompareIds] = useState<string[]>([]);

  useEffect(() => {
    saveBookmarks(bookmarks);
  }, [bookmarks]);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleCompare = (id: string) => {
    setCompareIds((prev) => toggleCompareSelection(prev, id, 3));
  };

  return (
    <div className="nexa-grid-bg relative flex min-h-screen flex-col bg-[#050507] text-[#FFFFFF] lg:flex-row">
      {/* Subtle Grain Texture Overlay */}
      <div
        aria-hidden="true"
        className="nexa-grain-overlay fixed inset-0 z-20"
      />

      <IntroOverlay />
      <CustomCursor key={location.pathname} />
      {!prefersReducedMotion && <ScrollProgress />}
      <Sidebar bookmarkCount={bookmarks.length} />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <div className="flex-1">
          <ErrorBoundary>
            <motion.div
              key={location.pathname}
              initial={prefersReducedMotion ? false : { opacity: 0.65, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense fallback={<RouteLoadingFallback />}>
                <Routes location={location}>
                  <Route
                    path="/"
                    element={
                      <HomePage
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                      />
                    }
                  />
                  <Route
                    path="/challenges"
                    element={
                      <ChallengesPage
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                      />
                    }
                  />
                  <Route
                    path="/challenges/:id"
                    element={
                      <ChallengeDetail
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                      />
                    }
                  />
                  <Route path="/domains" element={<DomainsPage />} />
                  <Route
                    path="/domains/:slug"
                    element={
                      <DomainDetailPage
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                      />
                    }
                  />
                  <Route
                    path="/medium"
                    element={
                      <CategoryTrackPage
                        track="medium"
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                      />
                    }
                  />
                  <Route
                    path="/hard"
                    element={
                      <CategoryTrackPage
                        track="hard"
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                      />
                    }
                  />
                  <Route
                    path="/software"
                    element={
                      <CategoryTrackPage
                        track="software"
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                      />
                    }
                  />
                  <Route
                    path="/hardware"
                    element={
                      <CategoryTrackPage
                        track="hardware"
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                      />
                    }
                  />
                  <Route
                    path="/saved"
                    element={
                      <SavedChallengesPage
                        bookmarks={bookmarks}
                        onToggleBookmark={toggleBookmark}
                        onClearBookmarks={() => setBookmarks([])}
                        compareIds={compareIds}
                        onToggleCompare={handleToggleCompare}
                        onClearCompare={() => setCompareIds([])}
                      />
                    }
                  />
                  <Route path="/pdf-library" element={<PdfLibraryPage />} />
                  <Route path="/event" element={<EventDetailsPage />} />
                  <Route path="/guidelines" element={<GuidelinesPage />} />
                  <Route path="/rules" element={<GuidelinesPage />} />
                  <Route path="/about" element={<AboutTechversePage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </motion.div>
          </ErrorBoundary>
        </div>

        <Footer />
      </div>

      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <MotionPreferencesProvider>
      <GraphicsQualityProvider>
        <HashRouter>
          <AppShell />
        </HashRouter>
      </GraphicsQualityProvider>
    </MotionPreferencesProvider>
  );
}
