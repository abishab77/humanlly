import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Zap, Leaf, Shield, Microscope, Recycle } from "lucide-react";
import healthcareImage from "@/assets/healthcare.jpg";

const AdvancedTextiles = () => {
  const technologies = [
    {
      icon: Zap,
      title: "Moisture-Wicking",
      description: "Advanced fabric technology that pulls moisture away from skin, keeping you dry and comfortable all day."
    },
    {
      icon: Shield,
      title: "Anti-Microbial",
      description: "Built-in antimicrobial properties that resist odor-causing bacteria and maintain freshness."
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Sustainable materials made from recycled fibers and organic compounds with minimal environmental impact."
    },
    {
      icon: Microscope,
      title: "UV Protection",
      description: "Integrated UV blocking technology providing UPF 50+ protection from harmful sun rays."
    },
    {
      icon: Recycle,
      title: "Wrinkle-Free",
      description: "Smart fiber technology that maintains crisp appearance without ironing or special care."
    }
  ];

  const innovations = [
    {
      name: "Smart Temperature Regulation",
      description: "Fabric that adapts to body temperature and external environment",
      applications: ["Athletic wear", "Workwear", "Travel clothing"],
      benefits: ["Thermal comfort", "Energy efficiency", "All-season versatility"]
    },
    {
      name: "Nano-Fiber Technology",
      description: "Ultra-fine fibers creating superior softness and durability",
      applications: ["Premium bedding", "Luxury apparel", "Medical textiles"],
      benefits: ["Enhanced comfort", "Longer lifespan", "Hypoallergenic properties"]
    },
    {
      name: "Bio-Based Materials",
      description: "Textiles made from renewable biological resources",
      applications: ["Sustainable fashion", "Eco-uniforms", "Green packaging"],
      benefits: ["Carbon footprint reduction", "Biodegradable", "Resource conservation"]
    },
    {
      name: "Performance Blends",
      description: "Engineered combinations of natural and synthetic fibers",
      applications: ["Sports apparel", "Industrial uniforms", "Outdoor gear"],
      benefits: ["Enhanced durability", "Improved performance", "Cost-effective"]
    }
  ];

  const applications = [
    {
      industry: "Healthcare",
      products: ["Scrubs", "Patient Gowns", "Bed Linens"],
      features: ["Antimicrobial", "Fluid-resistant", "Easy-care"]
    },
    {
      industry: "Sports & Fitness",
      products: ["Athletic Wear", "Yoga Clothing", "Team Uniforms"], 
      features: ["Moisture-wicking", "Stretch technology", "Odor control"]
    },
    {
      industry: "Industrial",
      products: ["Safety Wear", "Protective Clothing", "Work Uniforms"],
      features: ["Flame retardant", "Chemical resistant", "High visibility"]
    },
    {
      industry: "Hospitality",
      products: ["Hotel Linens", "Restaurant Uniforms", "Spa Wear"],
      features: ["Stain-resistant", "Quick-dry", "Luxurious feel"]
    }
  ];

  const sustainabilityFeatures = [
    "100% recycled polyester from plastic bottles",
    "Organic cotton certified by GOTS standards",
    "Water-efficient dyeing processes (50% less water)",
    "Zero harmful chemicals in production",
    "Biodegradable packaging materials",
    "Carbon-neutral shipping options",
    "Closed-loop manufacturing system",
    "Partnership with textile recycling programs"
  ];

  const testingStandards = [
    "AATCC Testing Standards",
    "ISO 9001 Quality Management",
    "Oeko-Tex Standard 100",
    "GREENGUARD Certification",
    "ASTM International Standards",
    "Global Organic Textile Standard (GOTS)",
    "Cradle to Cradle Certified",
    "REACH Compliance"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                  Advanced Textiles
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Innovation meets tradition in our advanced textile division. We combine cutting-edge 
                  fabric technology with time-honored craftsmanship to create materials that perform 
                  as beautifully as they look.
                </p>
                <div className="bg-secondary rounded-lg p-4 mb-8 text-primary">
                  <div className="flex items-center gap-3 mb-2">
                    <Microscope className="w-5 h-5" />
                    <span className="text-sm font-bold">INNOVATION HIGHLIGHT</span>
                  </div>
                  <p className="text-2xl font-bold mb-1">Next-Gen Fabrics</p>
                  <p className="text-sm opacity-90">Cutting-edge textile technology</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                    Explore Technology
                  </Button>
                  <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                    Request Samples
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img
                  src={healthcareImage}
                  alt="Advanced Textiles"
                  className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Technology Features */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Cutting-Edge Textile Technologies
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From moisture-wicking performance fabrics to eco-friendly sustainable materials, 
                we're pushing the boundaries of what's possible in textile manufacturing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {technologies.map((tech, index) => (
                <div key={index} className="text-center p-6 rounded-xl bg-card shadow-soft border border-border">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <tech.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {tech.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Innovation Showcase */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Our Latest Innovations
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Breakthrough technologies that are reshaping the future of textiles and manufacturing.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {innovations.map((innovation, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    {innovation.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {innovation.description}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Applications:</h4>
                      <ul className="space-y-2">
                        {innovation.applications.map((app, appIndex) => (
                          <li key={appIndex} className="flex items-center text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-primary mr-2" />
                            {app}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Benefits:</h4>
                      <ul className="space-y-2">
                        {innovation.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-center text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-primary mr-2" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industry Applications */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Industry Applications
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our advanced textiles are trusted across diverse industries for their superior performance and reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {applications.map((app, index) => (
                <div key={index} className="bg-card rounded-xl p-6 shadow-soft border border-border text-center">
                  <h3 className="text-xl font-semibold text-primary mb-4">
                    {app.industry}
                  </h3>
                  <div className="mb-4">
                    <h4 className="font-medium text-primary mb-2">Products:</h4>
                    <ul className="space-y-1">
                      {app.products.map((product, productIndex) => (
                        <li key={productIndex} className="text-sm text-muted-foreground">
                          {product}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-1 justify-center">
                      {app.features.map((feature, featureIndex) => (
                        <span key={featureIndex} className="bg-secondary/30 text-primary px-2 py-1 rounded text-xs">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sustainability & Standards */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Sustainability & Environmental Responsibility
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Our commitment to environmental stewardship drives innovation in sustainable textile 
                  production without compromising on quality or performance.
                </p>
                <ul className="space-y-4">
                  {sustainabilityFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-secondary/10 rounded-xl p-8 border border-secondary/30">
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  Quality & Testing Standards
                </h3>
                <p className="text-muted-foreground mb-6">
                  All our advanced textiles meet international quality and safety standards, 
                  ensuring reliable performance in every application.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {testingStandards.map((standard, index) => (
                    <div key={index} className="flex items-center">
                      <Shield className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{standard}</span>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white transition-all hover:shadow-lg">
                  View Certifications
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Experience the Future of Textiles?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Partner with Humanlly to leverage cutting-edge textile technology for your next project. 
              Innovation, sustainability, and performance combined.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                Request Technical Consultation
              </Button>
              <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                Get Sample Kit
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AdvancedTextiles;