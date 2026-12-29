import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Suspense, lazy, useEffect, useState } from 'react';
import { AboutUs } from './components/AboutUs';
import { CatalogSection } from './components/CatalogSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ContactSection } from './components/ContactSection';
import { EditorialMarquee } from './components/EditorialMarquee';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { OffersSection } from './components/OffersSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LanguageProvider } from './context/LanguageContext';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { ThemeProvider } from './context/ThemeContext';
import { useLanguage } from './context/useLanguage';
import { UI_STRINGS } from './i18n/translations';

const AdminPortal = lazy(() =>
  import('./components/AdminPortal').then((m) => ({ default: m.AdminPortal })),
);

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const search = new URLSearchParams(window.location.search);
  const path = window.location.pathname.toLowerCase();
  return (
    hash === '#/admin' ||
    hash.startsWith('#/admin/') ||
    search.has('admin') ||
    /\/admin\/?$/.test(path)
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] origin-left z-50 brand-gradient-bg pointer-events-none"
    />
  );
}

function StorefrontView() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />

      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-white focus:brand-gradient-bg"
      >
        {t(UI_STRINGS.nav.skipToContent)}
      </a>

      <EditorialMarquee />
      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <CategoriesSection onSelectCategory={setSelectedCategory} />
        <CatalogSection
          activeCategory={selectedCategory}
          onChangeCategory={setSelectedCategory}
        />
        <AboutUs />
        <OffersSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <ContactSection />
      </main>

      <Footer onSelectCategory={setSelectedCategory} />
      <WhatsAppFloat />
    </div>
  );
}

function AppContent() {
  const [isAdmin, setIsAdmin] = useState(() => checkIsAdminRoute());

  useEffect(() => {
    const syncRoute = () => setIsAdmin(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleBackToStore = () => {
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('admin');
      url.hash = '';
      if (/\/admin\/?$/i.test(url.pathname)) {
        url.pathname = url.pathname.replace(/\/admin\/?$/i, '/');
      }
      window.history.replaceState({}, '', url.toString());
    }
    setIsAdmin(false);
  };

  return isAdmin ? (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-stone-500">
          Loading Atelier Console…
        </div>
      }
    >
      <AdminPortal onBackToStore={handleBackToStore} />
    </Suspense>
  ) : (
    <StorefrontView />
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <SiteSettingsProvider>
            <AppContent />
          </SiteSettingsProvider>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
