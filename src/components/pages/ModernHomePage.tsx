import { ModernHero } from '../home/ModernHero';
import { ModernServices } from '../home/ModernServices';
import { TestimonialsCarousel } from '../home/TestimonialsCarousel';
import { CTASection } from '../home/CTASection';

export function ModernHomePage() {
  return (
    <div className="min-h-screen">
      <ModernHero />
      <ModernServices />
      <div data-section="testimonials">
        <TestimonialsCarousel />
      </div>
      <CTASection />
    </div>
  );
}