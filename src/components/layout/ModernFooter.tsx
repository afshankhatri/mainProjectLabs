import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

export function ModernFooter() {
  const navigate = useNavigate();
  const location = useLocation();

  const coreServices = [
    'Web Development',
    'AI Agents & ',
    'Logo Design',
    'UI/UX Design',
    'Video Editing'
  ];

  const otherServices = [
    'SEO Services',
    'Social Media Marketing',
    'ML Models',
    'Brand Strategy',
    'Content Creation'
  ];

  const handleTestimonialsClick = () => {
    // If we're not on home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      // Then scroll to testimonials section after a brief delay
      setTimeout(() => {
        const testimonialsSection = document.querySelector('[data-section="testimonials"]');
        if (testimonialsSection) {
          testimonialsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      // If already on home page, just scroll
      const testimonialsSection = document.querySelector('[data-section="testimonials"]');
      if (testimonialsSection) {
        testimonialsSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-card dark:bg-card border-t border-border transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="font-display text-2xl text-gradient mb-4">
              BarqLabs
            </div>
            <p className="text-muted-foreground mb-6">
              We are the best at what we do. Transforming ideas into digital excellence through our core services.
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
                <Mail size={16} className="mr-2" />
                afshan.barqlabs@gmail.com
              </div>
              <div className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
                <Phone size={16} className="mr-2" />
                +91-9152549454
              </div>
              <div className="flex items-center text-muted-foreground hover:text-foreground transition-colors">
                <MapPin size={16} className="mr-2" />
                Mumbai, India
              </div>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-display mb-4 text-foreground">Core Services</h3>
            <ul className="space-y-2">
              {coreServices.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => navigate('/services')}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Services */}
          <div>
            <h3 className="font-display mb-4 text-foreground">Other Services</h3>
            <ul className="space-y-2">
              {otherServices.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => navigate('/services')}
                    className="text-muted-foreground hover:text-primary transition-colors text-sm text-left"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display mb-4 text-foreground">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/portfolio')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/pricing')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={handleTestimonialsClick}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Testimonials
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blog')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/contact')}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © 2025 BarqLabs. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button
              onClick={() => navigate('/privacy')}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => navigate('/terms')}
              className="text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}