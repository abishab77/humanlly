import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Users, Clock, Shield, Award, Truck } from "lucide-react";
import corporateImage from "@/assets/corporate-collection.jpg";

const CorporateWear = () => {
  const features = [
    {
      icon: Users,
      title: "Team Unity",
      description: "Create a professional, unified appearance that strengthens your brand identity and team cohesion."
    },
    {
      icon: Shield,
      title: "Durable Quality",
      description: "Built to withstand daily wear with reinforced stitching and high-quality fabrics that maintain their appearance."
    },
    {
      icon: Award,
      title: "Professional Design",
      description: "Sophisticated cuts and styling that project competence and reliability in any business environment."
    },
    {
      icon: Clock,
      title: "Quick Delivery",
      description: "Fast turnaround times for corporate orders with dedicated production lines for business clients."
    },
    {
      icon: Truck,
      title: "Bulk Orders",
      description: "Competitive pricing for large quantity orders with flexible payment terms for corporate accounts."
    }
  ];

  const products = [
    {
      name: "Executive Polo Shirts",
      description: "Premium polo shirts perfect for management and client-facing roles.",
      features: ["Moisture-wicking fabric", "Wrinkle-resistant", "Logo embroidery options"],
      sizes: "XS to 5XL",
      colors: "12+ corporate colors",
      moq: "25 pieces"
    },
    {
      name: "Formal Shirts",
      description: "Crisp, professional shirts for office environments and formal meetings.",
      features: ["Easy-care fabric", "Stain-resistant finish", "Custom collar options"],
      sizes: "XS to 4XL",
      colors: "White, Blue, Grey variants",
      moq: "30 pieces"
    },
    {
      name: "Corporate T-Shirts",
      description: "Comfortable cotton t-shirts ideal for casual Fridays and team events.",
      features: ["100% cotton comfort", "Screen printing ready", "Bulk pricing available"],
      sizes: "XS to 6XL",
      colors: "15+ color options",
      moq: "50 pieces"
    },
    {
      name: "Workwear Uniforms",
      description: "Durable uniforms designed for industrial and service sector employees.",
      features: ["Heavy-duty construction", "Safety compliance", "Custom patches"],
      sizes: "XS to 5XL",
      colors: "Hi-vis and standard colors",
      moq: "20 pieces"
    }
  ];

  const benefits = [
    "Up to 15% discount on bulk orders (100+ pieces)",
    "Free logo design and embroidery setup",
    "Custom color matching for brand consistency",
    "Dedicated account manager for corporate clients",
    "Flexible payment terms (30-60 days for qualified accounts)",
    "Rush orders available with 7-day delivery",
    "Employee sizing service at your location",
    "Seasonal refresh programs with inventory management"
  ];

  const industries = [
    "IT Companies & Software Firms",
    "Banks & Financial Services", 
    "Hotels & Hospitality",
    "Healthcare & Medical Centers",
    "Manufacturing & Industrial",
    "Educational Institutions",
    "Retail & Customer Service",
    "Government & Public Sector"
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
                  Corporate Wear Solutions
                </h1>
                <p className="text-xl mb-6 opacity-90">
                  Elevate Your Team Look — Corporate Uniforms Designed for Comfort & Class. 
                  Professional attire that empowers organizations with both elegance and practical functionality.
                </p>
                <div className="bg-secondary rounded-lg p-4 mb-8 text-primary">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                      SPECIAL OFFER
                    </span>
                  </div>
                  <p className="text-2xl font-bold mb-1">Up to 15% Off</p>
                  <p className="text-sm">for Bulk Orders (100+ pieces)</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                    Get Corporate Quote
                  </Button>
                  <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                    Schedule Site Visit
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img
                  src={corporateImage}
                  alt="Corporate Wear"
                  className="rounded-lg shadow-2xl w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Why Choose Our Corporate Wear?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Perfect for creating a unified, polished look across your organization with custom branding and color options available.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.slice(0, 5).map((feature, index) => (
                <div key={index} className="text-center p-6 rounded-xl bg-card shadow-soft border border-border">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Range */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Our Corporate Product Range
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Professional attire solutions for every role and industry requirement.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {products.map((product, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {product.description}
                  </p>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {product.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-primary mr-2" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-primary">Sizes:</span>
                        <p className="text-muted-foreground">{product.sizes}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Colors:</span>
                        <p className="text-muted-foreground">{product.colors}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">MOQ:</span>
                        <p className="text-muted-foreground">{product.moq}</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white transition-all hover:shadow-lg">
                    Request Quote
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries Served */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Industries We Serve
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  From tech startups to established corporations, we provide professional uniforms 
                  that enhance your brand image and employee satisfaction.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {industries.map((industry, index) => (
                    <div key={index} className="flex items-center">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{industry}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-primary text-white rounded-xl p-8">
                <h3 className="text-2xl font-semibold mb-6">
                  Corporate Benefits Package
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-secondary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Upgrade Your Team's Image?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join hundreds of companies who trust Humanlly for their corporate uniform needs. 
              Professional appearance, exceptional quality, unbeatable service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                Start Corporate Order
              </Button>
              <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                Book Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CorporateWear;