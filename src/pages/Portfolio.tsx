import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Users, Package, TrendingUp, CheckCircle, Star } from "lucide-react";
import heroImage from "@/assets/hero-fabric1.jpg";
import corporateImage from "@/assets/corporate-collection.jpg";
import corporate1Image from "@/assets/corporate-collection1.jpg";
import corporate2Image from "@/assets/corporate-collection2.jpg";
import schoolImage from "@/assets/schoolsports.jpg";
import school2Image from "@/assets/schoolsports2.jpg";
import streethoodieImage from "@/assets/streethoodies.jpg";
import streethoodies1Image from "@/assets/streethoodies1.jpg";
import healthcareImage from "@/assets/healthcare.jpg";
import festiveImage from "@/assets/festive-collection.jpg";
import festive1Image from "@/assets/festivecolle.jpg";
import casualImage from "@/assets/casual-collection.jpg";
import casual1Image from "@/assets/casual-collection1.jpg";
import retailImage from "@/assets/retail.jpg";
import processImage from "@/assets/process.jpg";

const Portfolio = () => {
  const stats = [
    { icon: Users, value: "500+", label: "Happy Clients" },
    { icon: Package, value: "1M+", label: "Garments Delivered" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: TrendingUp, value: "98%", label: "Client Retention" }
  ];

  const projects = [
    {
      client: "Zoho Corporation",
      sector: "IT & Corporate",
      quantity: "1,000+ Units",
      timeline: "Under 2 Weeks",
      image: corporateImage,
      highlight: "Brand-accurate embroidery with consistent sizing"
    },
    {
      client: "Green Park International School",
      sector: "Education",
      quantity: "Complete Uniform Line",
      timeline: "Yearly Partnership",
      image: schoolImage,
      highlight: "Breathable, fade-resistant fabrics"
    },
    {
      client: "Chennai Runners Marathon",
      sector: "Sports & Events",
      quantity: "3,000 Units",
      timeline: "4 Days Early",
      image: school2Image,
      highlight: "Multi-color sponsor prints"
    },
    {
      client: "Urban Street Co.",
      sector: "Fashion & Retail",
      quantity: "Small Batch",
      timeline: "Creative Support",
      image: streethoodieImage,
      highlight: "Premium streetwear collection"
    },
    {
      client: "Apollo Hospitals",
      sector: "Healthcare",
      quantity: "Medical Uniforms",
      timeline: "Ongoing Supply",
      image: healthcareImage,
      highlight: "Antimicrobial fabric technology"
    },
    {
      client: "Taj Restaurant Group",
      sector: "Hospitality",
      quantity: "Multi-Location",
      timeline: "Chain-wide Rollout",
      image: retailImage,
      highlight: "Professional hospitality attire"
    }
  ];

  const capabilities = [
    "End-to-end manufacturing from concept to delivery",
    "Flexible production: bulk orders to small-batch runs",
    "Custom branding with embroidery and printing",
    "Strict quality control with on-time delivery",
    "Sustainable fabric options available",
    "Export capabilities to international markets"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section 
          className="relative h-[70vh] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary/60"></div>
          <div className="relative z-10 text-center text-primary-foreground animate-fade-in px-4">
            <div className="inline-block bg-secondary/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
              <span className="text-secondary font-semibold">Trusted Manufacturing Partner</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-serif font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl sm:text-2xl opacity-90 max-w-3xl mx-auto mb-8">
              Excellence delivered across 500+ projects for leading brands and institutions
            </p>
            <Button 
              size="lg"
              className="bg-secondary text-primary hover:bg-secondary/90"
              asChild
            >
              <Link to="/humanlly-plus">Partner With Us</Link>
            </Button>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={index}
                    className="text-center p-6 rounded-lg bg-secondary/10 hover:bg-secondary/20 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Icon className="h-10 w-10 text-primary mx-auto mb-3" />
                    <div className="text-4xl font-bold text-primary mb-2">
                      {stat.value}
                    </div>
                    <div className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Client Projects Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
                Client Success Stories
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Trusted by leading organizations across multiple sectors
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div 
                  key={index}
                  className="group bg-white rounded-xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.client}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full">
                        {project.sector}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                      {project.client}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.highlight}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Quantity:</span>
                        <span className="font-semibold text-foreground">{project.quantity}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Timeline:</span>
                        <span className="font-semibold text-foreground">{project.timeline}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-secondary">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="animate-fade-in">
                  <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                    Our Capabilities
                  </h2>
                  <p className="text-lg text-muted-foreground mb-8">
                    From Tiruppur, India's knitwear capital, we deliver world-class 
                    garment manufacturing with modern efficiency and traditional craftsmanship.
                  </p>

                  <div className="space-y-4">
                    {capabilities.map((capability, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3 animate-slide-up"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <CheckCircle className="h-6 w-6 text-secondary flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{capability}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="animate-slide-up">
                  <img
                    src={processImage}
                    alt="Manufacturing Process"
                    className="rounded-xl shadow-lg w-full h-[400px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Export Markets */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Global Presence
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Exporting quality garments to international markets
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {["UAE", "Qatar", "Saudi Arabia", "Singapore", "Malaysia"].map((country, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-lg p-6 text-center shadow-soft hover:shadow-hover hover:scale-105 transition-all duration-300 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-3xl mb-2">🌍</div>
                    <div className="text-sm font-semibold text-primary">
                      {country}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with quality manufacturing
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-white text-primary hover:bg-white/90 shadow-lg"
                asChild
              >
                <Link to="/humanlly-plus">Join Humanlly+</Link>
              </Button>
              <Button 
                size="lg"
                className="bg-secondary text-primary hover:bg-secondary/90 shadow-lg"
                asChild
              >
                <a href="mailto:support@humanlly.com">Contact Our Team</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
