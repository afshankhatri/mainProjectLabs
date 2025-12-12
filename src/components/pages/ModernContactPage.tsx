import { useState, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Mail, Phone, MapPin, Clock, CheckCircle, MessageSquare } from 'lucide-react';

export const ModernContactPage = memo(function ModernContactPage() {
  const navigate = useNavigate();
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    message: ''
  }); 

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

  const budgetRanges = [
    'Under $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000 - $25,000',
    '$25,000+'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (formSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center pt-24 transition-colors duration-300">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
            <CheckCircle size={40} className="text-green-600 dark:text-green-400" />
          </div>
          <h1 className="font-display text-4xl mb-4 text-foreground">Thank You!</h1>
          <p className="text-xl text-muted-foreground mb-8">
            We've received your message and will get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate('/')}
              className="bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all"
            >
              <span>Back to Home</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/services')}
              className="hover:scale-105 transition-all"
            >
              <span>View Services</span>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero dark:bg-gradient-to-br dark:from-background dark:to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="outline" className="mb-6 bg-white/60 dark:bg-card/60 backdrop-blur-sm border-primary/20">
            <MessageSquare size={14} className="mr-2 text-primary" />
            Get In Touch
          </Badge>
          <h1 className="font-display text-5xl lg:text-6xl mb-6 text-foreground">
            Let's Work <span className="text-gradient">Together</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Ready to transform your ideas into digital excellence? Get in touch and let's create something extraordinary.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Badge variant="secondary" className="bg-white/60 dark:bg-card/60 backdrop-blur-sm border-border/50 text-sm">
              24h Response Time
            </Badge>
            <Badge variant="secondary" className="bg-white/60 dark:bg-card/60 backdrop-blur-sm border-border/50 text-sm">
              Free Consultation
            </Badge>
            <Badge variant="secondary" className="bg-white/60 dark:bg-card/60 backdrop-blur-sm border-border/50 text-sm">
              Custom Solutions
            </Badge>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="font-display text-3xl mb-6 text-foreground">Get in Touch</h2>
              <p className="text-muted-foreground mb-8">
                We're here to help bring your vision to life. Reach out through any of these channels.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-primary p-3 rounded-lg">
                    <Mail size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1 text-foreground">Email</h3>
                    <p className="text-muted-foreground">afshan.barqlabs@gmail.com</p>
                    <p className="text-sm text-muted-foreground">We'll respond within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-primary p-3 rounded-lg">
                    <Phone size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1 text-foreground">Phone</h3>
                    <p className="text-muted-foreground">+91-9152549454</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri, 9am-6pm IST</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-primary p-3 rounded-lg">
                    <MapPin size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1 text-foreground">Office</h3>
                    <p className="text-muted-foreground">Mumbai, India</p>
                    <p className="text-sm text-muted-foreground">Available for meetings</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-primary p-3 rounded-lg">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1 text-foreground">Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday</p>
                    <p className="text-sm text-muted-foreground">9:00 AM - 6:00 PM IST</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8 bg-gradient-card backdrop-blur-sm border-0 shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name" className="text-foreground">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Your full name"
                        required
                        className="mt-2 bg-input-background border-border focus:border-ring transition-colors"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-foreground">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        required
                        className="mt-2 bg-input-background border-border focus:border-ring transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="phone" className="text-foreground">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        className="mt-2 bg-input-background border-border focus:border-ring transition-colors"
                      />
                    </div>
                    <div>
                      <Label htmlFor="company" className="text-foreground">Company/Organization</Label>
                      <Input
                        id="company"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        placeholder="Your company name"
                        className="mt-2 bg-input-background border-border focus:border-ring transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="service" className="text-foreground">Service Needed *</Label>
                    <Select value={formData.service} onValueChange={(value: string) => handleInputChange('service', value)}>
                      <SelectTrigger className="mt-2 bg-input-background border-border focus:border-ring transition-colors">
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <div className="px-2 py-1">
                          <p className="text-sm font-medium text-primary mb-1">Core Services</p>
                        </div>
                        {coreServices.map((service) => (
                          <SelectItem key={service} value={service} className="text-foreground">
                            {service}
                          </SelectItem>
                        ))}
                        <div className="px-2 py-1 border-t border-border mt-2">
                          <p className="text-sm font-medium text-muted-foreground mb-1">Other Services</p>
                        </div>
                        {otherServices.map((service) => (
                          <SelectItem key={service} value={service} className="text-foreground">
                            {service}
                          </SelectItem>
                        ))}
                        <SelectItem value="multiple" className="text-foreground">Multiple Services</SelectItem>
                        <SelectItem value="consultation" className="text-foreground">Free Consultation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="budget" className="text-foreground">Project Budget</Label>
                    <Select value={formData.budget} onValueChange={(value: string) => handleInputChange('budget', value)}>
                      <SelectTrigger className="mt-2 bg-input-background border-border focus:border-ring transition-colors">
                        <SelectValue placeholder="Select budget range" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {budgetRanges.map((range) => (
                          <SelectItem key={range} value={range} className="text-foreground">
                            {range}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message" className="text-foreground">Project Details *</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                      required
                      rows={6}
                      className="mt-2 bg-input-background border-border focus:border-ring transition-colors resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-primary hover:opacity-90 hover:scale-105 transition-all text-white border-0"
                  >
                    <span>Send Message</span>
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-muted/30 dark:bg-muted/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl lg:text-5xl mb-6 text-foreground">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Quick answers to common questions about our services and process.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <h3 className="font-display text-lg mb-3 text-foreground">How quickly can you start my project?</h3>
              <p className="text-muted-foreground text-sm">
                We typically begin new projects within 1-2 weeks of contract signing, depending on our current workload and project complexity.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <h3 className="font-display text-lg mb-3 text-foreground">Do you offer ongoing support?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! We provide comprehensive post-launch support and maintenance packages for all our core services.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <h3 className="font-display text-lg mb-3 text-foreground">Can you work with my existing team?</h3>
              <p className="text-muted-foreground text-sm">
                Absolutely. We seamlessly integrate with your existing team and workflows to ensure smooth collaboration.
              </p>
            </Card>

            <Card className="p-6 bg-gradient-card backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <h3 className="font-display text-lg mb-3 text-foreground">What's included in your pricing?</h3>
              <p className="text-muted-foreground text-sm">
                Our pricing includes all design and development work, revisions, testing, and handoff documentation. Additional services are clearly outlined.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
});

export default ModernContactPage;