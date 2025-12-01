import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { ModernHeader } from './components/layout/ModernHeader';
import { ModernFooter } from './components/layout/ModernFooter';
import { LoadingAnimation } from './components/layout/LoadingAnimation';
import { PageTransition } from './components/layout/PageTransition';
import { MouseTracker } from './components/layout/MouseTracker';
import { DynamicBackground } from './components/layout/DynamicBackground';
import { ModernHomePage } from './components/pages/ModernHomePage';
import { ModernServicesPage } from './components/pages/ModernServicesPage';
import { ModernContactPage } from './components/pages/ModernContactPage';
import { ServiceDetailPage } from './components/pages/ServiceDetailPage';
import { PortfolioPage } from './components/pages/PortfolioPage';

// Enhanced placeholder components for other pages
const PlaceholderPage = ({ title, onNavigate }: { title: string; onNavigate: (page: string) => void }) => (
  <div className="min-h-screen bg-background flex items-center justify-center pt-24 transition-colors duration-300">
    <div className="text-center">
      <h1 className="font-display text-4xl mb-4 text-foreground animate-fade-in-up">{title}</h1>
      <p className="text-muted-foreground mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>This page is coming soon.</p>
      <button
        onClick={() => onNavigate('home')}
        className="text-primary hover:underline transition-colors animate-fade-in-up hover-target"
        style={{ animationDelay: '0.4s' }}
      >
        Back to Home
      </button>
    </div>
  </div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  const handleNavigate = (page: string) => {
    if (page === currentPage) return;

  
    
    setIsTransitioning(true);
    
    // Create smooth transition effect
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      
      // End transition after page loads
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 400);
  };
 
  const renderPage = () => {
    // Check if it's a service detail page
    if (currentPage.startsWith('service-')) {
      return <ServiceDetailPage serviceId={currentPage} onNavigate={handleNavigate} />;
    }

    switch (currentPage) {
      case 'home':
        return <ModernHomePage onNavigate={handleNavigate} />;
      case 'services':
        return <ModernServicesPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ModernContactPage onNavigate={handleNavigate} />;
      case 'portfolio':
        return <PortfolioPage onNavigate={handleNavigate} />;
      case 'pricing':
        return <PlaceholderPage title="Pricing" onNavigate={handleNavigate} />;
      // case 'about':
      //   return <PlaceholderPage title="About Us" onNavigate={handleNavigate} />;
      case 'testimonials':
        return <PlaceholderPage title="Testimonials" onNavigate={handleNavigate} />;
      case 'blog':
        return <PlaceholderPage title="Blog" onNavigate={handleNavigate} />;
      case 'privacy':
        return <PlaceholderPage title="Privacy Policy" onNavigate={handleNavigate} />;
      case 'terms':
        return <PlaceholderPage title="Terms of Service" onNavigate={handleNavigate} />;
      default:
        return <ModernHomePage onNavigate={handleNavigate} />;
    }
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
      <MouseTracker />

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
            <ModernHeader currentPage={currentPage} onNavigate={handleNavigate} />
            
            <PageTransition 
              pageKey={currentPage} 
              isTransitioning={isTransitioning}
            >
              <main className="relative">
                {renderPage()}
              </main>
            </PageTransition>
            
            <ModernFooter onNavigate={handleNavigate} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}