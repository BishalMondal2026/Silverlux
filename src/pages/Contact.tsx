
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-card/30 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gold-gradient">
            About SilverLux
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            For over two decades, SilverLux has been crafting exquisite jewelry that captures 
            life's most precious moments. We blend traditional artisanship with contemporary 
            design to create pieces that are both timeless and modern.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-primary">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2000, SilverLux began as a small family business with a passion for 
                creating beautiful, meaningful jewelry. Today, we're proud to be one of Bangladesh's 
                premier jewelry brands, serving customers who appreciate quality, craftsmanship, and elegance.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every piece in our collection is carefully curated or crafted to meet our exacting 
                standards. From engagement rings that symbolize eternal love to statement pieces 
                that express personal style, we create jewelry for life's most important moments.
              </p>
            </div>
            <div className="relative">
              <div className="glass-effect rounded-2xl p-8 shimmer">
                <h3 className="text-2xl font-semibold mb-4 text-primary">Our Values</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Exceptional Quality & Craftsmanship
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Authentic Materials & Gemstones
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Personalized Customer Service
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Lifetime Quality Guarantee
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-card/20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-primary">Get In Touch</h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-6">
                <Card className="glass-effect border-border/20">
                  <CardContent className="p-6 text-center">
                    <MapPin className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Visit Our Store</h3>
                    <p className="text-muted-foreground text-sm">
                      Level 5, Jamuna Future Park<br />
                      Ka-244 Progoti Sharani<br />
                      Baridhara, Dhaka 1229
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-effect border-border/20">
                  <CardContent className="p-6 text-center">
                    <Phone className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Call Us</h3>
                    <p className="text-muted-foreground text-sm">
                      +880 1711-123456<br />
                      +880 2-9876543<br />
                      Daily: 10 AM - 10 PM
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-effect border-border/20">
                  <CardContent className="p-6 text-center">
                    <Mail className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Email Us</h3>
                    <p className="text-muted-foreground text-sm">
                      info@silverlux.com<br />
                      orders@silverlux.com<br />
                      support@silverlux.com
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-effect border-border/20">
                  <CardContent className="p-6 text-center">
                    <Clock className="h-8 w-8 mx-auto mb-4 text-primary" />
                    <h3 className="font-semibold mb-2">Business Hours</h3>
                    <p className="text-muted-foreground text-sm">
                      Mon - Thu: 10 AM - 10 PM<br />
                      Fri - Sun: 10 AM - 11 PM<br />
                      Holidays: 2 PM - 8 PM
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="glass-effect border-border/20">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Send Us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="bg-background/50 border-border/20 focus:border-primary/50"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="bg-background/50 border-border/20 focus:border-primary/50"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="bg-background/50 border-border/20 focus:border-primary/50"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3 py-2 bg-background/50 border border-border/20 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder-muted-foreground"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>
                  
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
