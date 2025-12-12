import { useState, useEffect, memo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  ArrowLeft, CheckCircle, Star, Zap, 
  Code, Bot, Palette, Smartphone, Video,
  Play, Eye, Download
} from 'lucide-react';
import { ImageWithFallback } from '../ux/ImageWithFallback';  

export const ServiceDetailPage = memo(function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const serviceData = {
    'video-editing': {
      icon: Video,
      title: "Video Editing",
      subtitle: "Professional video production and editing services",
      description: "Transform your raw footage into compelling stories with our professional video editing services. We specialize in creating cinematic-quality videos that engage your audience and deliver your message effectively.",
      image: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzU3OTIyMzkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-red-500 to-pink-500",
      price: "Starting at $500",
      features: [
        "4K Video Quality*",
        "Motion Graphics & Animation*",
        "Professional Color Grading*",
        "Sound Design & Mixing*",
        "Fast Turnaround Time*",
        "Unlimited Revisions*"
      ],
      process: [
        { title: "Briefing", description: "We discuss your vision and requirements" },
        { title: "Planning", description: "Create a detailed editing roadmap" },
        { title: "Editing", description: "Professional editing with your feedback" },
        { title: "Delivery", description: "Final video in all required formats" }
      ],
      portfolio: [
        { title: "Brand Commercial", type: "Commercial", thumbnail: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?w=400" },
        { title: "Product Demo", type: "Demo Video", thumbnail: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?w=400" },
        { title: "Social Media Campaign", type: "Social Media", thumbnail: "https://images.unsplash.com/photo-1682506457554-b34c9682e985?w=400" }
      ]
    },
    'ui-ux-design': {
      icon: Smartphone,
      title: "UI/UX Design",
      subtitle: "User-centered design solutions",
      description: "Create intuitive and engaging user experiences with our comprehensive UI/UX design services. We focus on user research, wireframing, prototyping, and creating design systems that drive conversions.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1aSUyMHV4JTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc1Nzk1MTg4NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-purple-500 to-indigo-500",
      price: "Starting at $500",
      features: [
        "User Research & Analysis*",
        "Wireframing & Prototyping*", 
        "Design System Creation*",
        "Usability Testing*",
        "Mobile-First Approach*",
        "Accessibility Compliance*"
      ],
      process: [
        { title: "Research", description: "Understanding users and business goals" },
        { title: "Design", description: "Creating wireframes and high-fidelity designs" },
        { title: "Prototype", description: "Interactive prototypes for testing" },
        { title: "Handoff", description: "Developer-ready designs and documentation" }
      ],
      portfolio: [
        { title: "E-commerce App", type: "Mobile App", thumbnail: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=400" },
        { title: "SaaS Dashboard", type: "Web App", thumbnail: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=400" },
        { title: "Portfolio Website", type: "Website", thumbnail: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=400" }
      ]
    },
    'logo-design': {
      icon: Palette,
      title: "Logo Design",
      subtitle: "Memorable brand identities",
      description: "Create a lasting impression with our professional logo design services. We craft unique, memorable logos that perfectly represent your brand and resonate with your target audience.",
      image: "https://images.unsplash.com/photo-1594926959777-345e30644273?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwZGVzaWduJTIwY3JlYXRpdmV8ZW58MXx8fHwxNzU3OTYyMjc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-pink-500 to-rose-500",
      price: "Starting at $500",
      features: [
        "Custom Logo Design*",
        "Brand Strategy Consultation*",
        "Vector File Formats*",
        "Multiple Design Variations*",
        "Brand Guidelines*",
        "Commercial License*"
      ],
      process: [
        { title: "Discovery", description: "Understanding your brand and vision" },
        { title: "Concepts", description: "Initial logo concepts and ideas" },
        { title: "Refinement", description: "Perfecting the chosen design" },
        { title: "Delivery", description: "Final files and brand guidelines" }
      ],
      portfolio: [
        { title: "Tech Startup Logo", type: "Technology", thumbnail: "https://images.unsplash.com/photo-1594926959777-345e30644273?w=400" },
        { title: "Restaurant Brand", type: "Food & Beverage", thumbnail: "https://images.unsplash.com/photo-1594926959777-345e30644273?w=400" },
        { title: "Fashion Brand", type: "Fashion", thumbnail: "https://images.unsplash.com/photo-1594926959777-345e30644273?w=400" }
      ]
    },
    'service-ai-agents-chatbot': {
      icon: Bot,
      title: "AI Agents & Chatbots",
      subtitle: "Intelligent conversational AI solutions",
      description: "Enhance customer engagement and automate business processes with our advanced AI agents and chatbots. We create intelligent conversational systems that provide 24/7 support and improve user experience.",
      image: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwcm9ib3R8ZW58MXx8fHwxNzU3OTQ4MzU1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-green-500 to-teal-500",
      price: "Starting at $5000",
      features: [ 
        "Natural Language Processing*",
        "Multi-Platform Integration*",
        "24/7 Automated Support*",
        "Custom Training Data*",
        "Analytics Dashboard*",
        "Continuous Learning*"
      ],
      process: [
        { title: "Analysis", description: "Understanding your business needs" },
        { title: "Development", description: "Building and training the AI system" },
        { title: "Integration", description: "Connecting to your platforms" },
        { title: "Optimization", description: "Continuous improvement and monitoring" }
      ],
      portfolio: [
        { title: "Customer Support Bot", type: "Support", thumbnail: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?w=400" },
        { title: "Sales Assistant", type: "Sales", thumbnail: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?w=400" },
        { title: "FAQ Automation", type: "Information", thumbnail: "https://images.unsplash.com/photo-1625314887424-9f190599bd56?w=400" }
      ]
    },
    'service-web-development': {
      icon: Code,
      title: "Web Development",
      subtitle: "Custom websites and web applications",
      description: "Build powerful, scalable web solutions with our expert development team. From simple websites to complex web applications, we deliver high-performance solutions using cutting-edge technologies.",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZ3xlbnwxfHx8fDE3NTc5NTYxMTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      gradient: "from-blue-500 to-cyan-500",
      price: "Starting at $5000",
      features: [
        "Responsive Web Design*",
        "Performance Optimization*",
        "SEO-Friendly Structure*",
        "CMS Integration*",
        "E-commerce Capabilities*",
        "API Development*"
      ],
      process: [
        { title: "Planning", description: "Project scope and technical requirements" },
        { title: "Development", description: "Coding and building your application" },
        { title: "Testing", description: "Quality assurance and bug fixes" },
        { title: "Launch", description: "Deployment and ongoing support" }
      ],
      portfolio: [
        { title: "E-commerce Platform", type: "E-commerce", thumbnail: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?w=400" },
        { title: "Corporate Website", type: "Corporate", thumbnail: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?w=400" },
        { title: "SaaS Application", type: "Web App", thumbnail: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?w=400" }
      ]
    }
  };

  const service = serviceData[serviceId as keyof typeof serviceData];

  if (!service) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-24">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Service Not Found</h1>
          <Button onClick={() => navigate('/services')}>
            <ArrowLeft size={16} className="mr-2" />
            Back to Home 
          </Button>
        </div>
      </div>
    );
  }
 
  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-hero dark:bg-gradient-to-br dark:from-background dark:to-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate('/services')}
              className="mr-4 p-2"
            >
              <ArrowLeft size={20} />
            </Button>
            <Badge variant="outline" className="bg-white/60 dark:bg-card/60 backdrop-blur-sm">
              <Icon size={14} className="mr-2" />
              {service.title}
            </Badge>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display text-5xl lg:text-6xl mb-6 text-foreground">
                {service.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                {service.description}
              </p>
              <div className="flex items-center space-x-4 mb-8">
                <Badge className="bg-gradient-primary text-white border-0">
                  <Star size={14} className="mr-1" />
                  Premium Service
                </Badge>
                <span className="text-lg font-semibold text-primary">
                  {service.price}
                </span>
              </div>
              <Button
                size="lg"
                onClick={() => navigate('/contact')}
                className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all"
              >
                Send a Query
              </Button>
            </div>

            <div>
              <Card className="overflow-hidden border-0 shadow-xl">
                <div className="relative">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-80 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20`} />
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 border-b border-border/50 sticky top-20 bg-background/80 backdrop-blur-sm z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'process', label: 'Our Process' },
              { id: 'portfolio', label: 'Portfolio' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  whitespace-nowrap pb-4 border-b-2 transition-colors font-medium
                  ${activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'overview' && (
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <h2 className="font-display text-3xl mb-6">Service Features</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div
                      key={feature}
                      className="flex items-center space-x-3 p-4 bg-muted/50 rounded-xl"
                    >
                      <CheckCircle size={20} className="text-green-500 flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Card className="p-8 bg-gradient-card border-0 shadow-lg sticky top-32">
                  <h3 className="font-display text-2xl mb-4">Ready to Start?</h3>
                  <p className="text-muted-foreground mb-6">
                    Get a custom quote for your {service.title.toLowerCase()} project.
                  </p>
                  <Button
                    onClick={() => navigate('/contact')}
                    className="w-full bg-gradient-primary hover:opacity-90 mb-4"
                  >
                    Send a Query
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => navigate('/portfolio')}
                    className="w-full"
                  >
                    View All Work
                  </Button>
                </Card>
              </div>
            </div>
          )}

          {activeTab === 'process' && (
            <div>
              <h2 className="font-display text-3xl mb-6 text-center">Our Process</h2>
              <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
                We follow a proven methodology to ensure your project success.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {service.process.map((step, index) => (
                  <Card
                    key={step.title}
                    className="p-6 text-center bg-gradient-card border-0 shadow-lg hover:scale-105 transition-transform"
                  >
                    <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                      {index + 1}
                    </div>
                    <h3 className="font-display text-xl mb-3">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div>
              <h2 className="font-display text-3xl mb-6 text-center">Sample Work</h2>
              <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
                Take a look at some of our recent {service.title.toLowerCase()} projects.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.portfolio.map((item, index) => (
                  <Card
                    key={item.title}
                    className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer"
                  >
                    <div className="relative h-48">
                      <ImageWithFallback
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <div className="flex space-x-4">
                          <Button size="sm" variant="secondary">
                            <Eye size={16} className="mr-2" />
                            View
                          </Button>
                          {service.title === 'Video Editing' && (
                            <Button size="sm" variant="secondary">
                              <Play size={16} className="mr-2" />
                              Play
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-lg mb-2">{item.title}</h3>
                      <Badge variant="secondary" className="text-xs">
                        {item.type}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl mb-6">
            Ready to Start Your {service.title} Project?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss your requirements and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => navigate('/contact')}
              className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all"
            >
              Send a Query
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/services')}
            >
              View All Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
});

export default ServiceDetailPage;