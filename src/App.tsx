import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { ModernHeader } from './components/layout/ModernHeader';
import { ModernFooter } from './components/layout/ModernFooter';
import { LoadingAnimation } from './components/layout/LoadingAnimation';
import { PageTransition } from './components/layout/PageTransition';
import { MouseTracker } from './components/layout/MouseTracker';
import { DynamicBackground } from './components/layout/DynamicBackground';
import { ModernHomePage } from './components/pages/ModernHomePage';

// Lazy load heavy pages for better initial load
const ModernServicesPage = lazy(() => import('./components/pages/ModernServicesPage').then(m => ({ default: m.ModernServicesPage })));
const ModernContactPage = lazy(() => import('./components/pages/ModernContactPage').then(m => ({ default: m.ModernContactPage })));
const ServiceDetailPage = lazy(() => import('./components/pages/ServiceDetailPage').then(m => ({ default: m.ServiceDetailPage })));
const PortfolioPage = lazy(() => import('./components/pages/PortfolioPage').then(m => ({ default: m.PortfolioPage })));
const ProjectDetailPage = lazy(() => import('./components/pages/ProjectDetailPage').then(m => ({ default: m.ProjectDetailPage })));

// Placeholder components for future pages
const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="min-h-screen bg-background flex items-center justify-center pt-24 transition-colors duration-300">
    <div className="text-center">
      <h1 className="font-display text-4xl mb-4 text-foreground animate-fade-in-up">{title}</h1>
      <p className="text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>This page is coming soon.</p>
    </div>
  </div>
);

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center pt-24">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto mb-4"></div>
      <p className="text-muted-foreground">Loading...</p>
    </div>
  </div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mounted, setMounted] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Don't render anything until mounted (prevents hydration issues)
  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300 cursor-glow">
      {/* Dynamic Background */}
      <DynamicBackground />
      
      {/* Custom Mouse Tracker */}
      {/* <MouseTracker /> -- no need for this will remove the code related to this component later */}

      {/* Loading Animation */}
      <AnimatePresence>
        {isLoading && (
          <LoadingAnimation onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <AnimatePresence>
        {!isLoading && (
          <div className="relative z-10">
            <ModernHeader />
            
            <PageTransition pageKey={location.pathname}>
              <main className="relative">
                <Suspense fallback={<PageLoader />}>
                  <Routes>
                    <Route path="/" element={<ModernHomePage />} />
                    <Route path="/services" element={<ModernServicesPage />} />
                    <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
                    <Route path="/contact" element={<ModernContactPage />} />
                    <Route path="/portfolio" element={<PortfolioPage />} />
                    <Route path="/portfolio/:projectId" element={<ProjectDetailPage />} />
                    <Route path="/pricing" element={<PlaceholderPage title="Pricing" />} />
                    <Route path="/testimonials" element={<PlaceholderPage title="Testimonials" />} />
                    <Route path="/blog" element={<PlaceholderPage title="Blog" />} />
                    <Route path="/privacy" element={<PlaceholderPage title="Privacy Policy" />} />
                  <Route path="/terms" element={<PlaceholderPage title="Terms of Service" />} />
                  </Routes>
                </Suspense>
              </main>
            </PageTransition>
            
            <ModernFooter />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}