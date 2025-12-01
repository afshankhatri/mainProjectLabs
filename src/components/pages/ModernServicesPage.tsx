import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Code, Bot, Palette, Smartphone, Video, 
  Search, Share2, Brain, Target, PenTool,
  ArrowRight, Star, CheckCircle, Zap
} from 'lucide-react';
import { ImageWithFallback } from '../ux/ImageWithFallback';
import { FloatingElement } from '../layout/MouseTracker';

interface ModernServicesPageProps {
// interface ModernServicesPageFixedProps {
  onNavigate: (page: string) => void;
}

export function ModernServicesPage({ onNavigate }: ModernServicesPageProps) {
// export function ModernServicesPageFixed({ onNavigate }: ModernServicesPageFixedProps) {
  const [visibleSections, setVisibleSections] = useState<string[]>([]);
  const pageRef = useRef<HTMLDivElement>(null);

  const coreServices = [
    { 
      id: 'web-development',
      icon: Code,
      title: "Web Development",
      description: "Custom websites and web applications built with cutting-edge technologies for optimal performance and user experience.",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTc5NTYxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-blue-500 to-cyan-500",
      price: "Starting at $5,00",
      features: ["Responsive Design", "Performance Optimized", "SEO Ready", "CMS Integration", "E-commerce Ready"],
      technologies: ["React", "Next.js", "Node.js", "TypeScript", "Tailwind CSS"]
    },
    {
      id: 'ai-chatbot',
      icon: Bot,
      title: "AI Agents & chatbots",
      description: "Intelligent conversational AI solutions that enhance customer engagement and automate business processes.",
      image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3OTQ4MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-green-500 to-teal-500",
      price: "Starting at $5,00",
      features: ["Natural Language Processing", "24/7 Availability", "Multi-platform Integration", "Custom Training", "Analytics Dashboard"],
      technologies: ["OpenAI GPT", "LangChain", "Python", "TensorFlow", "AWS"]
    },
    {
      id: 'logo-design',
      icon: Palette,
      title: "Logo Design",
      description: "Memorable brand identities that capture your company's essence and make a lasting impression on your audience.",
      image: "https://images.unsplash.com/photo-1594926959777-345e30644273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzU3OTYyMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-pink-500 to-rose-500",
      price: "Starting at $500",
      features: ["Brand Strategy", "Vector Graphics", "Multiple Variations", "Brand Guidelines", "Commercial License"],
      technologies: ["Adobe Illustrator", "Figma", "Sketch", "InDesign", "Photoshop"]
    },
    {
      id: 'ui-ux-design',
      icon: Smartphone,
      title: "UI/UX Design",
      description: "User-centered design solutions that create intuitive, engaging experiences across web and mobile platforms.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1Nzk1MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-500 to-indigo-500",
      price: "Starting at $5500",
      features: ["User Research", "Prototyping", "Design Systems", "Usability Testing", "Mobile-First Design"],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Principle"]
    },
    {
      id: 'video-editing',
      icon: Video,
      title: "Video Editing",
      description: "Professional video production and editing services that bring your stories to life with cinematic quality.",
      image: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTIyMzkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-red-500 to-orange-500",
      price: "Starting at $500",
      features: ["Motion Graphics", "Color Grading", "Sound Design", "4K Quality", "Fast Turnaround"],
      technologies: ["After Effects", "Premiere Pro", "DaVinci Resolve", "Cinema 4D", "Audition"]
    }
  ];

  const otherServices = [
    {
      icon: Search,
      title: "SEO Services",
      description: "Boost your online visibility with comprehensive search engine optimization strategies.",
      price: "Starting at $200/month"
    },
    {
      icon: Share2,
      title: "Social Media Marketing",
      description: "Engage your audience across all social platforms with compelling content and strategies.",
      price: "Starting at $500/month"
    },
    {
      icon: Brain,
      title: "ML Models",
      description: "Custom machine learning solutions tailored to your specific business needs.",
      price: "Starting at $2,000"
    },
    {
      icon: Target,
      title: "Brand Strategy",
      description: "Comprehensive brand positioning and strategy development for market leadership.",
      price: "Starting at $500"
    },
    {
      icon: PenTool,
      title: "Content Creation",
      description: "High-quality content that engages your audience and drives conversions.",
      price: "Starting at $500/month"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('data-section');
            if (sectionId) {
              setVisibleSections(prev => [...prev, sectionId]);
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = pageRef.current?.querySelectorAll('[data-section]');
    sections?.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-background transition-colors duration-300">
      {/* Hero Section */}
      <section 
        data-section="hero"
        className={`pt-32 pb-16 bg-gradient-hero dark:bg-gradient-to-br dark:from-background dark:to-card transition-all duration-1000 ${
          visibleSections.includes('hero') ? 'animate-fade-in-up' : 'opacity-0'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="outline" className="mb-6 bg-white/60 dark:bg-card/60 backdrop-blur-sm border-primary/20">
              <Zap size={14} className="mr-2 text-primary" />
              Premium Services
            </Badge>
          </motion.div>
          
          <motion.h1 
            className="font-display text-5xl lg:text-6xl mb-6 text-foreground"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Our <span className="text-gradient text-shadow-glow">Expert</span> Services
          </motion.h1>
          
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            We excel in 5 core services that drive digital transformation. 
            Each service is delivered with excellence and backed by our expertise.
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-center">
              <Star className="text-primary mr-1" size={16} />
              <span>5.0 Rating</span>
            </div>
            <div className="w-1 h-1 bg-border rounded-full" />
            <span>500+ Projects</span>
            <div className="w-1 h-1 bg-border rounded-full" />
            <span>80+ Happy Clients</span>
          </motion.div>
        </div>
      </section>

      {/* Core Services */}
      <section 
        data-section="core-services"
        className="py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          

          <div className="grid lg:grid-cols-2 gap-8">
            {coreServices.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ 
                    y: -8,
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                >
                  <Card
                    className="group cursor-pointer p-0 overflow-hidden border-0 bg-gradient-card backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 interactive-element hover-target transform-3d"
                    onClick={() => onNavigate(`service-${service.id.replace('ai-chatbot', 'ai-agents-chatbot')}`)}
                  >
                    <div className="grid md:grid-cols-2">
                      {/* Image */}
                      <div className="relative h-64 md:h-auto overflow-hidden">
                        <ImageWithFallback
                          src={service.image}
                          alt={service.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-70 group-hover:opacity-60 transition-opacity`} />
                        <div className="absolute top-4 left-4">
                          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3">
                            <Icon size={24} className="text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-4 left-4">
                          <Badge variant="secondary" className="bg-white/20 text-white border-0 backdrop-blur-sm">
                            {service.price}
                          </Badge>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6 flex flex-col justify-between">
                        <div>
                          <h3 className="font-display text-xl mb-3 text-foreground group-hover:text-primary transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                            {service.description}
                          </p>

                          {/* Features */}
                          <div className="mb-4">
                            <h4 className="font-medium text-sm mb-2 text-foreground">Key Features:</h4>
                            <ul className="space-y-1">
                              {service.features.slice(0, 3).map((feature) => (
                                <li key={feature} className="flex items-center text-xs text-muted-foreground">
                                  <CheckCircle size={12} className="text-green-500 mr-2 flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technologies */}
                          <div className="mb-6">
                            <h4 className="font-medium text-sm mb-2 text-foreground">Technologies:</h4>
                            <div className="flex flex-wrap gap-1">
                              {service.technologies.slice(0, 3).map((tech) => (
                                <Badge key={tech} variant="outline" className="text-xs bg-muted/50 border-border/50">
                                  {tech}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>

                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                          <Button
                            className="w-full bg-gradient-primary hover:opacity-90 transition-all text-white border-0 btn-enhanced"
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate('contact');
                            }}
                          >
                            <span>Get Quote</span>
                            <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section 
        data-section="other-services"
        className="py-24 bg-muted/30 dark:bg-muted/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2 
              className="font-display text-4xl lg:text-5xl mb-6 text-foreground"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Additional <span className="text-gradient">Services</span>
            </motion.h2>
            <motion.p 
              className="text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Comprehensive solutions to support your complete digital transformation journey.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherServices.map((service, index) => {
              const Icon = service.icon;
              
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                >
                  <Card
                    className="p-6 bg-gradient-card backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer interactive-element hover-target"
                    onClick={() => onNavigate('contact')}
                  >
                    <div className="flex items-center mb-4">
                      <div className="bg-gradient-primary p-3 rounded-lg mr-4">
                        <Icon size={20} className="text-white" />
                      </div>
                      <div>
                        <h3 className="font-display text-foreground group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <Badge variant="outline" className="text-xs mt-1 bg-muted/50 border-border/50">
                          {service.price}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">
                      {service.description}
                    </p>
                    <Button
                      variant="ghost"
                      className="p-0 h-auto text-primary hover:text-primary group/btn"
                    >
                      <span>Learn More</span>
                      <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        data-section="cta"
        className="py-24 bg-gradient-primary text-white"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2 
            className="font-display text-4xl lg:text-5xl mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p 
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Let's discuss your project and create something extraordinary together.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                size="lg"
                onClick={() => onNavigate('contact')}
                className="bg-white text-primary hover:bg-white/90 transition-all btn-enhanced hover-target"
              >
                <span>Get Free Quote</span>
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
                className="border-white text-white hover:bg-white hover:text-primary transition-all hover-target glass"
              >
                <span>View Portfolio</span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}