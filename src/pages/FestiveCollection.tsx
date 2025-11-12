import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Sparkles, Heart, Gift, Calendar, Crown } from "lucide-react";
import festiveImage from "@/assets/festive-collection.jpg";

const FestiveCollection = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Elegant Designs",
      description: "Intricate details and timeless silhouettes that make you feel extraordinary for every special occasion."
    },
    {
      icon: Crown,
      title: "Premium Fabrics",
      description: "Rich fabrics with subtle shine and luxurious feel that never go out of style."
    },
    {
      icon: Heart,
      title: "Memorable Moments",
      description: "Designed to capture the magic of special moments—from elegant dinner parties to grand celebrations."
    },
    {
      icon: Gift,
      title: "Custom Styling",
      description: "Personalized fitting and styling options to ensure you look perfect for your special day."
    },
    {
      icon: Calendar,
      title: "Seasonal Collections",
      description: "Updated collections for different festive seasons and cultural celebrations throughout the year."
    }
  ];

  const collections = [
    {
      name: "Wedding Collection",
      description: "Exquisite attire for the most important day of your life.",
      occasions: ["Weddings", "Engagement Parties", "Reception Events"],
      fabrics: ["Silk", "Chiffon", "Organza", "Velvet"],
      colors: "Ivory, Blush, Gold, Deep Jewel Tones",
      customization: "Full custom fitting available"
    },
    {
      name: "Festival Wear",
      description: "Celebrate traditions with contemporary festive designs.",
      occasions: ["Diwali", "Christmas", "New Year", "Cultural Festivals"],
      fabrics: ["Brocade", "Embroidered Cotton", "Silk Blends"],
      colors: "Traditional & Modern Festive Colors",
      customization: "Cultural motifs and patterns"
    },
    {
      name: "Party Dresses",
      description: "Stand out at every celebration with stunning party wear.",
      occasions: ["Birthday Parties", "Anniversaries", "Social Events"],
      fabrics: ["Sequined Fabrics", "Satin", "Tulle", "Georgette"],
      colors: "Bold & Vibrant Party Colors",
      customization: "Embellishment options available"
    },
    {
      name: "Formal Evening",
      description: "Sophisticated elegance for upscale evening events.",
      occasions: ["Galas", "Award Ceremonies", "Corporate Events"],
      fabrics: ["Premium Silk", "Crepe", "Taffeta"],
      colors: "Classic Black, Navy, Wine, Emerald",
      customization: "Professional styling consultation"
    }
  ];

  const specialFeatures = [
    "Hand-embroidered details and beadwork",
    "Custom color matching for themed events",
    "Professional alteration services",
    "Rush orders for last-minute occasions",
    "Matching accessories coordination",
    "Seasonal style consultations",
    "Group orders for wedding parties",
    "Traditional and contemporary fusion designs"
  ];

  const occasions = [
    {
      event: "Weddings & Receptions",
      description: "Bridal wear, bridesmaids dresses, and guest attire",
      timeline: "6-8 weeks for custom orders"
    },
    {
      event: "Cultural Festivals", 
      description: "Traditional and modern fusion wear for celebrations",
      timeline: "3-4 weeks standard delivery"
    },
    {
      event: "Corporate Galas",
      description: "Professional evening wear for business events",
      timeline: "2-3 weeks express service"
    },
    {
      event: "Social Celebrations",
      description: "Birthday parties, anniversaries, and milestone events",
      timeline: "1-2 weeks quick turnaround"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
                  Festive Collection
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Make every celebration memorable with our festive collection. These dresses are 
                  designed to capture the magic of special moments—from elegant dinner parties to 
                  grand celebrations.
                </p>
                <div className="bg-secondary rounded-lg p-4 mb-8 text-primary">
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="w-5 h-5" />
                    <span className="text-sm font-bold">FESTIVE SPECIAL</span>
                  </div>
                  <p className="text-2xl font-bold mb-1">20% Off Festive Orders</p>
                  <p className="text-sm opacity-90">Valid until end of season</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                    Browse Collection
                  </Button>
                  <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                    Book Styling Session
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img
                  src={festiveImage}
                  alt="Festive Collection"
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
                What Makes Our Festive Wear Special?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Rich fabrics, intricate details, and timeless silhouettes that make you feel extraordinary. 
                Luxurious materials with subtle shine that never go out of style.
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

        {/* Collections */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Our Festive Collections
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Curated collections for every special occasion and celebration in your life.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {collections.map((collection, index) => (
                <div key={index} className="bg-card rounded-xl p-8 shadow-soft border border-border">
                  <h3 className="text-2xl font-semibold text-primary mb-4">
                    {collection.name}
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    {collection.description}
                  </p>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-2">Perfect For:</h4>
                      <div className="flex flex-wrap gap-2">
                        {collection.occasions.map((occasion, occasionIndex) => (
                          <span key={occasionIndex} className="bg-secondary/30 text-primary px-3 py-1 rounded-full text-sm">
                            {occasion}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="font-medium text-primary">Fabrics:</span>
                        <p className="text-muted-foreground">{collection.fabrics.join(", ")}</p>
                      </div>
                      <div>
                        <span className="font-medium text-primary">Colors:</span>
                        <p className="text-muted-foreground">{collection.colors}</p>
                      </div>
                    </div>
                    <div>
                      <span className="font-medium text-primary">Customization:</span>
                      <p className="text-muted-foreground text-sm">{collection.customization}</p>
                    </div>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white transition-all hover:shadow-lg">
                    Explore Collection
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Occasions & Timeline */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Special Occasions We Cater To
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Whether it's a traditional celebration or a modern social event, we have the perfect 
                  outfit to make your special moments even more memorable.
                </p>
                <div className="space-y-6">
                  {occasions.map((occasion, index) => (
                    <div key={index} className="border-l-4 border-secondary pl-6">
                      <h3 className="text-xl font-semibold text-primary mb-2">
                        {occasion.event}
                      </h3>
                      <p className="text-muted-foreground mb-2">
                        {occasion.description}
                      </p>
                      <p className="text-sm text-primary font-medium">
                        ⏱️ {occasion.timeline}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-secondary/10 to-secondary/20 rounded-xl p-8 border border-secondary/30">
                <h3 className="text-2xl font-semibold text-primary mb-6">
                  Special Services & Features
                </h3>
                <ul className="space-y-4">
                  {specialFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-white transition-all hover:shadow-lg">
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-primary via-primary/90 to-primary/80 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-serif font-bold mb-6">
              Create Magical Moments with Humanlly
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Transform your special occasions into unforgettable memories with our exquisite 
              festive collection. Every detail crafted to perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 transition-all hover:shadow-lg">
                Start Custom Order
              </Button>
              <Button size="lg" className="bg-primary/20 text-white border-2 border-white hover:bg-primary/30 transition-all hover:shadow-lg">
                Visit Our Showroom
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FestiveCollection;