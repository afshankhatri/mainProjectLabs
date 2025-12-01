import { ModernHero } from '../home/ModernHero';
import { ModernServices } from '../home/ModernServices';
import { TestimonialsCarousel } from '../home/TestimonialsCarousel';
import { CTASection } from '../home/CTASection';

interface ModernHomePageProps {
  onNavigate: (page: string) => void;
}

export function ModernHomePage({ onNavigate }: ModernHomePageProps) {
  return (
    <div className="min-h-screen">
      <ModernHero onNavigate={onNavigate} />
      <ModernServices onNavigate={onNavigate} />
      <div data-section="testimonials">
        <TestimonialsCarousel />
      </div>
      <CTASection onNavigate={onNavigate} />
    </div>
  );
} 