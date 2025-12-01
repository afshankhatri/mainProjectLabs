import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { CheckCircle, Zap, Clock, Users } from 'lucide-react';

interface CTASectionProps {
  onNavigate: (page: string) => void;
}

export function CTASection({ onNavigate }: CTASectionProps) {
  const guarantees = [
    {
      icon: CheckCircle,
      title: "100% Satisfaction",
      description: "Guaranteed quality"
    },
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "On-time, every time"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Industry professionals"
    }
  ];

  return (
    <section className="py-24 bg-gradient-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 2px, transparent 2px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Header */}
        <Badge variant="secondary" className="mb-6 bg-white/20 text-white border-0 backdrop-blur-sm">
          <Clock size={14} className="mr-2" />
          Ready to Get Started?
        </Badge>

        <h2 className="font-display text-4xl lg:text-5xl mb-6">
          Ready to Work with <span className="text-yellow-300">the Best</span>?
        </h2>

        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Join hundreds of satisfied clients who chose excellence. Let's bring your vision to life.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            size="lg"
            onClick={() => onNavigate('contact')}
            className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all shadow-lg"
          >
            Get Started Today
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => onNavigate('pricing')}
            className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all shadow-lg"
          >
            View Pricing
          </Button>
        </div>

        {/* Guarantees */}
        <div className="grid md:grid-cols-3 gap-8">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <div
                key={guarantee.title}
                className="flex flex-col items-center text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 mb-4">
                  <Icon size={24} className="text-white" />
                </div>
                <h3 className="font-display text-lg mb-2">{guarantee.title}</h3>
                <p className="text-white/80 text-sm">{guarantee.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl animate-float" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-float" style={{ animationDelay: '3s' }} />
    </section>
  );
}