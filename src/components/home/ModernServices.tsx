import { useState, useEffect, useRef } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { 
  Code, Bot, Palette, Smartphone, Video, 
  ArrowRight, Star, Zap
} from 'lucide-react';
import { ImageWithFallback } from '../ux/ImageWithFallback';

interface ModernServicesProps {
  onNavigate: (page: string) => void;
} 

export function ModernServices({ onNavigate }: ModernServicesProps) {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const services = [
    {
      id: 'video-editing',
      icon: Video,
      title: "Video Editing",
      description: "Professional video production and editing services that bring your stories to life with cinematic quality.",
      image: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTIyMzkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-red-500 to-pink-500",
      tags: ["Motion Graphics", "Color Grading", "4K Quality"],
      popular: true
    },
    {
      id: 'ui-ux-design',
      icon: Smartphone,
      title: "UI/UX Design",
      description: "User-centered design solutions that create intuitive, engaging experiences across web and mobile platforms.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1Nzk1MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-500 to-indigo-500",
      tags: ["User Research", "Prototyping", "Design Systems"],
      popular: true
    },
    {
      id: 'logo-design',
      icon: Palette,
      title: "Logo Design",
      description: "Memorable brand identities that capture your company's essence and make a lasting impression.",
      image: "https://images.unsplash.com/photo-1594926959777-345e30644273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzU3OTYyMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-pink-500 to-rose-500",
      tags: ["Brand Strategy", "Vector Graphics", "Multiple Variations"]
    },
    { 
      id: 'ai-agents-chatbot',
      icon: Bot,
      title: "AI Agents & Chatbots",
      description: "Intelligent conversational AI solutions that enhance customer engagement and automate business processes.",
      image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3OTQ4MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-green-500 to-teal-500",
      tags: ["Natural Language", "24/7 Availability", "Multi-platform"]
    },
    {
      id: 'web-development',
      icon: Code,
      title: "Web Development",
      description: "Custom websites and web applications built with cutting-edge technologies for optimal performance.",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTc5NTYxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-blue-500 to-cyan-500",
      tags: ["Responsive Design", "Performance", "SEO Ready"]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.service-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 bg-white/60 dark:bg-card/60 backdrop-blur-sm">
            <Zap size={14} className="mr-2 text-primary" />
            Our Core Services
          </Badge>
          <h2 className="font-display text-4xl lg:text-5xl mb-6 text-foreground">
            What We Do <span className="text-gradient">Best</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            These are our core services where we deliver exceptional results and exceed expectations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isVisible = visibleCards.includes(index);
            
            return (
              <Card
                key={service.id}
                data-index={index}
                className={`service-card group cursor-pointer relative overflow-hidden border-0 bg-gradient-card backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:shadow-xl ${
                  isVisible ? 'animate-scale-in opacity-100' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => onNavigate(`service-${service.id}`)}
              >
                {/* Popular Badge */}
                {service.popular && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-primary text-white border-0 shadow-sm">
                      <Star size={12} className="mr-1" />
                      Popular
                    </Badge>
                  </div>
                )}

                {/* Image Header */}
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 group-hover:opacity-50 transition-opacity`} />
                  
                  {/* Icon */}
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 group-hover:bg-white/30 transition-colors">
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs bg-muted/50 text-muted-foreground border-0"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    className="w-full group/btn justify-between p-0 h-auto text-primary hover:text-primary"
                  >
                    <span>Explore Service</span>
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Need something else? We offer comprehensive digital solutions.
          </p>
          <Button
            variant="outline"
            onClick={() => onNavigate('services')}
            className="bg-white/60 dark:bg-card/60 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-card/80"
          >
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}