import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Package, Truck, Star, Clock, Shield } from "lucide-react";
import casualImage from "@/assets/streethoodies.jpg";

const RetailerSolutions = () => {
  const features = [
    {
      icon: Package,
      title: "Flexible Ordering",
      description: "From small boutiques to large retail chains - order quantities that work for your business model."
    },
    {
      icon: Truck,
      title: "Reliable Delivery",
      description: "Consistent supply chain management with on-time delivery across India and international markets."
    },
    {
      icon: Star,
      title: "Quality Assurance",
      description: "Every piece undergoes rigorous quality checks before leaving our manufacturing facility in Tiruppur."
    },
    {
      icon: Clock,
      title: "Quick Turnaround",
      description: "Standard orders processed within 15-20 days, express orders available for urgent requirements."
    },
    {
      icon: Shield,
      title: "Brand Protection",
      description: "Secure packaging and discreet shipping to protect your brand integrity and customer experience."
    }
  ];

  const collections = [
    {
      name: "Casual Everyday",
      description: "Comfortable t-shirts, polo shirts, and casual wear perfect for daily retail.",
      sizes: "XS to 5XL",
      fabrics: "Cotton, Cotton Blends, Bamboo Fiber",
      moq: "50 pieces per design"
    },
    {
      name: "Premium Line",
      description: "High-end garments with superior finish for upscale boutiques and fashion stores.",
      sizes: "XS to 3XL",
      fabrics: "Premium Cotton, Linen Blends, Organic Materials",
      moq: "25 pieces per design"
    },
    {
      name: "Seasonal Collections",
      description: "Trend-focused pieces updated quarterly to keep your inventory fresh and relevant.",
      sizes: "XS to 4XL", 
      fabrics: "Seasonal-appropriate materials",
      moq: "30 pieces per design"
    }
  ];

  const benefits = [
    "Competitive wholesale pricing with volume discounts",
    "Private label and custom branding options available",
    "Seasonal catalogues with trending designs",
    "Dedicated account manager for large retail partners",
    "Flexible payment terms for established retailers",
    "Sample support for new product testing",
    "Marketing material support for retail displays"
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                  Retailer Solutions
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Premium dress collections designed for retail stores, boutiques, and fashion outlets. 
                  Our casual line celebrates the beauty of simplicity—comfortable, versatile designs 
                  that your customers will love wearing every day.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                    Get Wholesale Pricing
                  </Button>
                  <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                    Request Catalogue
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img
                  src={casualImage}
                  alt="Retailer Solutions"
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
                Why Choose Humanlly for Retail?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From morning coffee runs to weekend brunches, these pieces blend comfort with understated sophistication.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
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

        {/* Product Collections */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Our Retail Collections
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Curated collections designed specifically for retail success with proven market appeal.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {collections.map((collection, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {collection.description}
                  </p>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="font-medium text-primary">Size Range:</span>
                      <span className="text-muted-foreground">{collection.sizes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-primary">Fabrics:</span>
                      <span className="text-muted-foreground text-right">{collection.fabrics}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-primary">MOQ:</span>
                      <span className="text-muted-foreground">{collection.moq}</span>
                    </div>
                  </div>
                  <Button className="w-full mt-6">
                    View Collection
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Retailer Benefits */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Retailer Benefits & Support
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We understand the challenges of retail business. Our comprehensive support system 
                  is designed to help you succeed with our products.
                </p>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-primary/5 rounded-xl p-8 border border-primary/20">
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  Get Started Today
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="font-medium">Free Catalogue</span>
                    <Button variant="outline" size="sm" className="hover:bg-primary hover:text-white transition-all">Request</Button>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="font-medium">Sample Kit</span>
                    <Button variant="outline" size="sm" className="hover:bg-primary hover:text-white transition-all">Order</Button>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-border">
                    <span className="font-medium">Wholesale Pricing</span>
                    <Button variant="outline" size="sm" className="hover:bg-primary hover:text-white transition-all">Get Quote</Button>
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <span className="font-medium">Partnership Program</span>
                    <Button variant="outline" size="sm" className="hover:bg-primary hover:text-white transition-all">Learn More</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Partner with Humanlly?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Join hundreds of successful retailers who trust Humanlly for quality garments and reliable service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                Become a Retail Partner
              </Button>
              <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RetailerSolutions;