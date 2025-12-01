import { useState, useEffect, useRef } from 'react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Eye, ExternalLink, Play, Star, Filter,
  Code, Bot, Palette, Smartphone, Video
} from 'lucide-react';
import { ImageWithFallback } from '../ux/ImageWithFallback';

interface PortfolioPageProps {
  onNavigate: (page: string) => void;
}


export function PortfolioPage({ onNavigate }: PortfolioPageProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [visibleProjects, setVisibleProjects] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      category: "web-development",
      service: "Web Development",
      description: "A modern e-commerce platform with advanced features and seamless user experience.",
      image: "https://images.unsplash.com/photo-1748326650737-33500fdfda30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwYnJhbmRpbmd8ZW58MXx8fHwxNzU3OTY0MzQxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "Next.js", "Stripe", "MongoDB"],
      client: "RetailCorp",
      duration: "3 months",
      rating: 5,
      featured: true
    },
    {
      id: 2,
      title: "AI Customer Support Bot",
      category: "ai-chatbot",
      service: "AI Agents",
      description: "Intelligent chatbot that reduced customer service costs by 60% while improving satisfaction.",
      image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3OTQ4MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["OpenAI", "Python", "React", "WebSocket"],
      client: "TechSupport Inc",
      duration: "2 months",
      rating: 5,
      featured: true
    },
    {
      id: 3,
      title: "Brand Identity Package",
      category: "logo-design",
      service: "Logo Design",
      description: "Complete brand identity including logo, color palette, and brand guidelines.",
      image: "https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwb3J0Zm9saW98ZW58MXx8fHwxNzU3ODkzNzc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Illustrator", "Figma", "Photoshop"],
      client: "StartupX",
      duration: "1 month",
      rating: 5,
      featured: false
    },
    {
      id: 4,
      title: "Mobile Banking App",
      category: "ui-ux-design",
      service: "UI/UX Design",
      description: "Intuitive mobile banking app with advanced security features and seamless UX.",
      image: "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ258ZW58MXx8fHwxNzU3OTY5OTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Figma", "Principle", "Adobe XD"],
      client: "FinanceBank",
      duration: "4 months",
      rating: 5,
      featured: true
    },
    {
      id: 5,
      title: "Product Launch Video",
      category: "video-editing",
      service: "Video Editing",
      description: "Cinematic product launch video that achieved 2M+ views and 15% conversion rate.",
      image: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTIyMzkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["After Effects", "Premiere Pro", "Cinema 4D"],
      client: "InnovateTech",
      duration: "6 weeks",
      rating: 5,
      featured: true
    },
    {
      id: 6,
      title: "SaaS Dashboard",
      category: "web-development",
      service: "Web Development",
      description: "Complex analytics dashboard with real-time data visualization and reporting.",
      image: "https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjBwb3J0Zm9saW98ZW58MXx8fHwxNzU3ODkzNzc4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
      client: "DataCorp",
      duration: "5 months",
      rating: 5,
      featured: false
    }
  ];

  const filters = [
    { id: 'all', label: 'All Projects', icon: Filter },
    { id: 'web-development', label: 'Web Development', icon: Code },
    { id: 'ai-chatbot', label: 'AI Agents', icon: Bot },
    { id: 'logo-design', label: 'Logo Design', icon: Palette },
    { id: 'ui-ux-design', label: 'UI/UX Design', icon: Smartphone },
    { id: 'video-editing', label: 'Video Editing', icon: Video },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const featuredProjects = projects.filter(project => project.featured);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleProjects(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const projectCards = sectionRef.current?.querySelectorAll('.project-card');
    projectCards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero dark:bg-gradient-to-br dark:from-background dark:to-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="outline" className="mb-6 bg-white/60 dark:bg-card/60 backdrop-blur-sm border-primary/20">
            <Star size={14} className="mr-2 text-primary" />
            Our Work
          </Badge>
          <h1 className="font-display text-5xl lg:text-6xl mb-6 text-foreground">
            Our <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore our latest projects and see how we've helped businesses transform their digital presence.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Star className="text-primary mr-1" size={16} />
              <span>500+ Projects Delivered</span>
            </div>
            <div className="w-1 h-1 bg-border rounded-full" />
            <span>80+ Happy Clients</span>
            <div className="w-1 h-1 bg-border rounded-full" />
            <span>5.0 Average Rating</span>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {featuredProjects.slice(0, 4).map((project, index) => {
              // const isVisible = visibleProjects.includes(index);
              const isVisible = true;
              console.log(visibleProjects);
              
              return (
                <Card
                  key={project.id}
                  data-index={index}
                  className={`project-card group overflow-hidden border-0 bg-gradient-card backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer ${
                    isVisible ? 'animate-scale-in opacity-100' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex space-x-4">
                        <Button size="sm" variant="secondary">
                          <Eye size={16} className="mr-2" />
                          View
                        </Button>
                        {project.service === 'Video Editing' && (
                          <Button size="sm" variant="secondary">
                            <Play size={16} className="mr-2" />
                            Play
                          </Button>
                        )}
                        <Button size="sm" variant="secondary">
                          <ExternalLink size={16} className="mr-2" />
                          Live
                        </Button>
                      </div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-gradient-primary text-white border-0">
                        Featured
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="flex items-center bg-black/50 backdrop-blur-sm rounded-full px-2 py-1">
                        <Star size={12} className="text-yellow-400 fill-current mr-1" />
                        <span className="text-white text-xs">{project.rating}.0</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <Badge variant="outline" className="text-xs bg-muted/50 border-border/50">
                        {project.service}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{project.duration}</span>
                    </div>
                    
                    <h3 className="font-display text-xl mb-2 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs bg-muted/50 border-0">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs bg-muted/50 border-0">
                          +{project.technologies.length - 3} more
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Client: {project.client}
                      </span>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary">
                        View Details
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Projects with Filter */}
      <section ref={sectionRef} className="py-24 bg-muted/30 dark:bg-muted/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl mb-6 text-foreground">
              All <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Browse through our complete portfolio organized by service category.
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-2">
              {filters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <Button
                    key={filter.id}
                    variant={activeFilter === filter.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveFilter(filter.id)}
                    className={`transition-all duration-200 ${
                      activeFilter === filter.id
                        ? 'bg-gradient-primary text-white border-0'
                        : 'bg-white/60 dark:bg-card/60 backdrop-blur-sm border-border/50 hover:bg-white dark:hover:bg-card'
                    }`}
                  >
                    <Icon size={14} className="mr-2" />
                    {filter.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const isVisible = visibleProjects.includes(index + 10); // Offset for featured projects
              
              return (
                <Card
                  key={`${project.id}-${activeFilter}`}
                  data-index={index + 10}
                  className={`project-card group overflow-hidden border-0 bg-gradient-card backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer ${
                    isVisible ? 'animate-scale-in opacity-100' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex space-x-2">
                        <Button size="sm" variant="secondary">
                          <Eye size={14} />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <ExternalLink size={14} />
                        </Button>
                      </div>
                    </div>
                    {project.featured && (
                      <div className="absolute top-2 right-2">
                        <Badge className="bg-gradient-primary text-white border-0 text-xs">
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-xs bg-muted/50 border-border/50">
                        {project.service}
                      </Badge>
                      <div className="flex items-center">
                        <Star size={10} className="text-yellow-400 fill-current mr-1" />
                        <span className="text-xs text-muted-foreground">{project.rating}.0</span>
                      </div>
                    </div>
                    
                    <h3 className="font-display text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-xs mb-3 leading-relaxed">
                      {project.description.slice(0, 80)}...
                    </p>

                    <div className="text-xs text-muted-foreground">
                      {project.client} • {project.duration}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <h3 className="font-display text-2xl mb-4 text-foreground">
              Ready to Start Your Project?
            </h3>
            <p className="text-muted-foreground mb-6">
              Let's create something amazing together.
            </p>
            <Button
              onClick={() => onNavigate('contact')}
              className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all"
            >
              <span>Get Started</span>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}





// add real projects in portfolio page