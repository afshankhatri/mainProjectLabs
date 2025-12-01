import { useState, useEffect, useRef } from 'react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Set<number>>(new Set());
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      position: "CEO, TechStart Inc.",
      service: "Web Development",
      rating: 5,
      content: "BarqLabs delivered our web application ahead of schedule with exceptional quality. Their attention to detail is unmatched, and the performance optimizations they implemented exceeded our expectations.",
      shortContent: "BarqLabs delivered our web application ahead of schedule with exceptional quality. Their attention to detail is unmatched...",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "Michael Chen",
      position: "Marketing Director, GrowthCo",
      service: "AI Agents",
      rating: 5,
      content: "The AI chatbot they built increased our customer engagement by 300%. The natural language processing capabilities are incredible, and the 24/7 support has transformed our customer service operations completely.",
      shortContent: "The AI chatbot they built increased our customer engagement by 300%. Absolutely phenomenal work...",
      avatar: "MC"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      position: "Founder, CreativeStudio",
      service: "Logo Design",
      rating: 5,
      content: "Our new logo perfectly captures our brand essence. The design process was collaborative and inspiring, with multiple iterations that helped us discover our true brand identity.",
      shortContent: "Our new logo perfectly captures our brand essence. The design process was collaborative and inspiring...",
      avatar: "ER"
    },
    {
      id: 4,
      name: "David Kim",
      position: "Product Manager, InnovateLab",
      service: "UI/UX Design",
      rating: 5,
      content: "The user experience they designed increased our app engagement by 250%. The research-driven approach and user-centered design principles resulted in an interface that our users absolutely love using daily.",
      shortContent: "The user experience they designed increased our app engagement by 250%. Outstanding work from start to finish...",
      avatar: "DK"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      position: "Marketing Head, BrandForward",
      service: "Video Editing",
      rating: 5,
      content: "The promotional videos they created exceeded our expectations. The quality and creativity are top-notch, with cinematic storytelling that perfectly represents our brand values and messaging.",
      shortContent: "The promotional videos they created exceeded our expectations. The quality and creativity are top-notch...",
      avatar: "LT"
    },
    {
      id: 6,
      name: "James Wilson",
      position: "Startup Founder, NextGen",
      service: "Web Development",
      rating: 5,
      content: "From concept to launch, BarqLabs handled everything perfectly. Our website is fast, beautiful, and converts amazingly. The SEO optimization and performance metrics are outstanding.",
      shortContent: "From concept to launch, BarqLabs handled everything perfectly. Our website is fast, beautiful, and converts amazingly...",
      avatar: "JW"
    }
  ];

  const cardsPerView = 3;
  const maxIndex = Math.ceil(testimonials.length / cardsPerView) - 1;

  const startAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }

    return () => stopAutoPlay();
  }, [isAutoPlaying, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev >= maxIndex ? 0 : prev + 1));
  };

  const toggleExpanded = (id: number) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex * cardsPerView,
    (currentIndex + 1) * cardsPerView
  );

  return (
    <section className="py-24 bg-muted/30 dark:bg-muted/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 bg-white/60 dark:bg-card/60 backdrop-blur-sm border-primary/20">
            <Star size={14} className="mr-2 text-primary" />
            Client Testimonials
          </Badge>
          <h2 className="font-display text-4xl lg:text-5xl mb-6 text-foreground">
            What Our <span className="text-gradient">Clients Say</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients say about our work.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Navigation Buttons */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -ml-12 hidden lg:block">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              className="bg-white/80 dark:bg-card/80 backdrop-blur-sm border-border/50 hover:bg-white dark:hover:bg-card"
            >
              <ChevronLeft size={20} />
            </Button>
          </div>
          
          <div className="absolute right-0 top-1/2 -translate-y-1/2 z-10 -mr-12 hidden lg:block">
            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              className="bg-white/80 dark:bg-card/80 backdrop-blur-sm border-border/50 hover:bg-white dark:hover:bg-card"
            >
              <ChevronRight size={20} />
            </Button>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
            {visibleTestimonials.map((testimonial, index) => {
              const isExpanded = expandedCards.has(testimonial.id);
              const displayContent = isExpanded ? testimonial.content : testimonial.shortContent;
              
              return (
                <Card
                  key={`${testimonial.id}-${currentIndex}`}
                  className="p-6 bg-white/80 dark:bg-card/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Quote Icon */}
                  <div className="mb-4">
                    <Quote size={24} className="text-primary/30" />
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-yellow-400 fill-current"
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <div className="mb-4">
                    <p className="text-muted-foreground leading-relaxed italic text-sm">
                      "{displayContent}"
                    </p>
                    
                    {/* Read More/Less Button */}
                    {testimonial.content.length > testimonial.shortContent.length && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(testimonial.id)}
                        className="mt-2 p-0 h-auto text-primary hover:text-primary text-xs"
                      >
                        {isExpanded ? 'Read Less' : 'Read More'}
                      </Button>
                    )}
                  </div>

                  {/* Author */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {testimonial.position}
                        </p>
                      </div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-muted/50 border-border/50"
                    >
                      {testimonial.service}
                    </Badge>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center gap-4 mt-8 lg:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePrev}
              className="bg-white/80 dark:bg-card/80 backdrop-blur-sm border-border/50"
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNext}
              className="bg-white/80 dark:bg-card/80 backdrop-blur-sm border-border/50"
            >
              <ChevronRight size={20} />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? 'bg-primary w-8'
                    : 'bg-border hover:bg-muted-foreground'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-display text-3xl text-primary mb-2">500+</div>
            <div className="text-sm text-muted-foreground">Projects Delivered</div>
          </div>
          <div>
            <div className="font-display text-3xl text-accent mb-2">80+</div>
            <div className="text-sm text-muted-foreground">Happy Clients</div>
          </div>
          <div>
            <div className="font-display text-3xl text-primary mb-2">100.0</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div>
            <div className="font-display text-3xl text-accent mb-2">100%</div>
            <div className="text-sm text-muted-foreground">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}