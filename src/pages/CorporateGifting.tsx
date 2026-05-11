import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Gift, Heart, Sparkles, Package, Clock, Users, Star } from "lucide-react";
import festiveImage from "@/assets/festive-collection.jpg";

const CorporateGifting = () => {
  const features = [
    {
      icon: Gift,
      title: "Curated Gift Sets",
      description: "Thoughtfully designed gift packages that reflect your brand values and appreciation for your team or clients."
    },
    {
      icon: Heart,
      title: "Personalization",
      description: "Custom embroidery, monogramming, and branded packaging to make each gift truly special and memorable."
    },
    {
      icon: Sparkles,
      title: "Premium Quality",
      description: "Handpicked sustainable textiles and artisan-crafted products that showcase exceptional craftsmanship."
    },
    {
      icon: Package,
      title: "Elegant Packaging",
      description: "Beautiful, eco-friendly gift packaging that creates a lasting impression from the moment it's received."
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Reliable delivery schedules for festivals, corporate events, and special occasions with bulk order support."
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Personal account manager to help you select, customize, and coordinate your corporate gifting needs."
    }
  ];

  const giftCategories = [
    {
      name: "Executive Gift Sets",
      description: "Premium textile gifts for senior management, board members, and VIP clients.",
      items: [
        "Handwoven silk scarves with custom packaging",
        "Organic cotton luxury towel sets",
        "Artisan-crafted shawls and stoles",
        "Premium fabric gift hampers"
      ],
      moq: "10 sets",
      priceRange: "₹2,500 - ₹8,000 per set"
    },
    {
      name: "Employee Appreciation",
      description: "Thoughtful gifts to celebrate milestones, festivals, and employee achievements.",
      items: [
        "Branded organic cotton t-shirts",
        "Eco-friendly tote bags with custom prints",
        "Festive wear collections",
        "Sustainable fabric accessories"
      ],
      moq: "25 pieces",
      priceRange: "₹500 - ₹2,000 per piece"
    },
    {
      name: "Client Gifting",
      description: "Sophisticated gifts that strengthen business relationships and brand recall.",
      items: [
        "Custom embroidered premium shirts",
        "Designer fabric gift boxes",
        "Handcrafted textile art pieces",
        "Luxury home textile sets"
      ],
      moq: "15 sets",
      priceRange: "₹1,500 - ₹5,000 per set"
    },
    {
      name: "Festival Hampers",
      description: "Seasonal gift collections for Diwali, New Year, and other celebrations.",
      items: [
        "Traditional wear gift sets",
        "Festive fabric collections",
        "Artisan textile hampers",
        "Sustainable celebration packages"
      ],
      moq: "20 hampers",
      priceRange: "₹1,000 - ₹4,000 per hamper"
    }
  ];

  const occasions = [
    "Diwali & Festival Celebrations",
    "New Year Corporate Gifts",
    "Employee Anniversaries",
    "Client Appreciation Events",
    "Product Launch Giveaways",
    "Conference & Event Gifts",
    "Retirement & Milestone Gifts",
    "Welcome Kits for New Joiners"
  ];

  const benefits = [
    "Bulk order discounts up to 20% (100+ pieces)",
    "Free custom branding and logo embroidery",
    "Complimentary gift packaging and presentation boxes",
    "Flexible payment terms for corporate accounts",
    "Pan-India delivery with tracking",
    "Gift registry and recipient management",
    "Seasonal catalog with trending gift ideas",
    "Sustainable and ethically sourced products"
  ];

  const testimonials = [
    {
      company: "Tech Innovations Pvt Ltd",
      feedback: "Humanlly's corporate gifting service made our Diwali celebrations special. The quality and presentation exceeded expectations!",
      person: "HR Director"
    },
    {
      company: "Global Finance Corp",
      feedback: "We've been gifting Humanlly's premium textile sets to our clients for 3 years. Always impressive quality and timely delivery.",
      person: "Marketing Head"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-accent to-accent/80 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                  Corporate Gifting Solutions
                </h1>
                <p className="text-xl mb-6 opacity-90">
                  Celebrate Relationships with Thoughtful, Sustainable Gifts. 
                  Premium textile gifts that express gratitude, strengthen bonds, and reflect your brand's values.
                </p>
                <div className="bg-white rounded-lg p-4 mb-8 text-accent">
                  <div className="flex items-center gap-3 mb-2">
                    <Gift className="w-6 h-6" />
                    <span className="font-bold text-lg">Special Gifting Season Offer</span>
                  </div>
                  <p className="text-2xl font-bold mb-1">Up to 20% Off</p>
                  <p className="text-sm">on Bulk Orders (100+ pieces) + Free Customization</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-accent hover:bg-white/90 transition-all hover:shadow-lg">
                    Explore Gift Catalog
                  </Button>
                  <Button size="lg" className="bg-accent/20 text-white border-2 border-white hover:bg-accent/30 transition-all hover:shadow-lg">
                    Request Custom Quote
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img
                  src={festiveImage}
                  alt="Corporate Gifting"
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
                Why Choose Humanlly for Corporate Gifting?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Sustainable, elegant, and meaningful gifts that leave a lasting impression on your employees, clients, and partners.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6 rounded-xl bg-card shadow-soft border border-border">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-full mb-4">
                    <feature.icon className="w-8 h-8 text-accent" />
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

        {/* Gift Categories */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Our Gift Collections
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Curated gift categories for every occasion and recipient, from executive gifts to employee appreciation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {giftCategories.map((category, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {category.description}
                  </p>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Includes:</h4>
                      <ul className="space-y-2">
                        {category.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center text-sm text-muted-foreground">
                            <Check className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm pt-4 border-t border-border">
                      <div>
                        <span className="font-medium text-primary">MOQ:</span>
                        <p className="text-muted-foreground">{category.moq}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Price Range:</span>
                        <p className="text-muted-foreground">{category.priceRange}</p>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white transition-all hover:shadow-lg">
                    View Collection
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Occasions */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Perfect for Every Occasion
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  From festivals to milestones, our corporate gifting solutions help you celebrate 
                  every special moment with elegance and thoughtfulness.
                </p>
                <div className="grid grid-cols-1 gap-4">
                  {occasions.map((occasion, index) => (
                    <div key={index} className="flex items-center">
                      <Star className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-muted-foreground">{occasion}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-accent text-white rounded-xl p-8">
                <h3 className="text-2xl font-semibold mb-6">
                  Corporate Gifting Benefits
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-white mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                What Our Clients Say
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-accent fill-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.feedback}"
                  </p>
                  <div className="border-t border-border pt-4">
                    <p className="font-semibold text-primary">{testimonial.company}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.person}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-accent text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Ready to Make Your Gifting Memorable?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Let us help you create meaningful connections through thoughtful, sustainable corporate gifts. 
              Contact our gifting specialists today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-accent hover:bg-white/90 transition-all hover:shadow-lg">
                Download Gift Catalog
              </Button>
              <Button size="lg" className="bg-accent/20 text-white border-2 border-white hover:bg-accent/30 transition-all hover:shadow-lg">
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

export default CorporateGifting;
