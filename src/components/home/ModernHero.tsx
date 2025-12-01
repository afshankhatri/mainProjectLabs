import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ChevronRight, Sparkles } from 'lucide-react';
import { FloatingElement, ParallaxElement } from '../layout/MouseTracker';

interface ModernHeroProps {
  onNavigate: (page: string) => void;
}

export function ModernHero({ onNavigate }: ModernHeroProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    'Web Development',
    'ai agents chatbot', 
    'Logo Design',
    'UI/UX Design',
    'Video Editing'
  ];

  return (
    <section className="min-h-screen bg-gradient-hero dark:bg-gradient-to-br dark:from-background dark:to-card flex items-center pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Top Badge */}
          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'}`}>
            <Badge 
              variant="secondary" 
              className="mb-8 bg-white/80 dark:bg-card/80 text-primary border border-primary/20 backdrop-blur-sm hover:scale-105 transition-transform cursor-pointer"
              onClick={() => onNavigate('services')}
            >
              <Sparkles size={14} className="mr-2" />
              Premium Tech-Creative Services
            </Badge>
          </div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl mb-6 leading-tight text-foreground">
              <FloatingElement intensity={0.5}>
                We Are The{' '}
                <span className="text-gradient text-shadow-glow">Best</span>{' '}
                At What We Do
              </FloatingElement>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <div className={`transition-all duration-700 delay-300 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'}`}>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Delivering exceptional{' '}
              <span className="font-semibold text-primary">Web Development</span>,{' '}
              <span className="font-semibold text-accent">AI Solutions</span>,{' '}
              <span className="font-semibold text-primary">Design</span>, and{' '}
              <span className="font-semibold text-accent">Video Editing</span>{' '}
              services that elevate your brand to new heights.
            </p>
          </div>

          {/* Service Tags */}
          <div className={`transition-all duration-700 delay-400 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'}`}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {services.map((service, index) => (
                <Badge
                  key={service}
                  variant="outline"
                  className="px-4 py-2 bg-white/60 dark:bg-card/60 backdrop-blur-sm border-border/50 hover:border-primary/50 hover:bg-white/80 dark:hover:bg-card/80 transition-all cursor-pointer hover:scale-105"
                  style={{ animationDelay: `${(index + 5) * 100}ms` }}
                  onClick={() => onNavigate(`service-${service.toLowerCase().replace(/[^a-z0-9]/g, '-')}`)}
                >
                  {service}
                </Badge>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button 
                  size="lg"
                  onClick={() => onNavigate('services')}
                  className="bg-gradient-primary hover:opacity-90 transition-all shadow-lg hover:shadow-xl group hover-target btn-enhanced animate-pulse-glow"
                >
                  <span>Work With The Best</span>
                  <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Button 
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('portfolio')}
                  className="border-border bg-white/60 dark:bg-card/60 backdrop-blur-sm hover:bg-white/80 dark:hover:bg-card/80 transition-all hover-target glass"
                >
                  <span>View Our Portfolio</span>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <div className={`transition-all duration-700 delay-600 ${isVisible ? 'animate-slide-up opacity-100' : 'opacity-0'}`}>
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <span>Trusted by innovative companies</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Floating Elements */}
      <ParallaxElement speed={0.1} className="absolute top-20 left-10">
        <motion.div 
          className="w-20 h-20 bg-primary/10 rounded-full blur-xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
        />
      </ParallaxElement>
      
      <ParallaxElement speed={0.15} className="absolute top-40 right-10">
        <motion.div 
          className="w-32 h-32 bg-accent/10 rounded-full blur-xl"
          animate={{ 
            y: [0, 30, 0],
            scale: [1, 0.9, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 2
          }}
        />
      </ParallaxElement>
      
      <ParallaxElement speed={0.05} className="absolute bottom-20 left-1/4">
        <motion.div 
          className="w-16 h-16 bg-primary/10 rounded-full blur-xl"
          animate={{ 
            y: [0, -15, 0],
            rotate: [0, 180, 360],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity, 
            ease: "easeInOut",
            delay: 4
          }}
        />
      </ParallaxElement>
    </section>
  );
}