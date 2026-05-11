import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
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
import festive1Image from "@/assets/festive-collection1.jpg";
import casualImage from "@/assets/casual-collection.jpg";
import casual1Image from "@/assets/casual-collection1.jpg";

const Products = () => {
  const productCategories = [
    {
      id: "polo-tshirts",
      name: "Polo T-Shirts",
      description: "Premium polo t-shirts with custom branding options. Perfect for corporate uniforms, events, and promotional merchandise.",
      features: ["100% Cotton & Blends", "Custom Embroidery", "Multiple Colors", "Bulk Orders"],
      images: [corporateImage, corporate1Image, corporate2Image],
      link: "/corporate-wear"
    },
    {
      id: "crewneck-tshirts",
      name: "Crewneck T-Shirts",
      description: "Classic crewneck t-shirts in various fabrics. Ideal for casual wear, team uniforms, and branded merchandise.",
      features: ["Soft Cotton Fabric", "Screen Printing", "Dry-Fit Options", "Custom Tags"],
      images: [casualImage, casual1Image, schoolImage],
      link: "/collections"
    },
    {
      id: "sportswear",
      name: "Sportswear & Athletic Wear",
      description: "High-performance sportswear with moisture-wicking technology. Designed for athletes, sports events, and active lifestyles.",
      features: ["Moisture-Wicking", "Breathable Fabric", "Fade-Resistant", "Quick Dry"],
      images: [schoolImage, school2Image, casualImage],
      link: "/collections#sports"
    },
    {
      id: "hoodies-sweatshirts",
      name: "Hoodies & Sweatshirts",
      description: "Comfortable hoodies and sweatshirts for streetwear brands and casual collections. Available in various weights and styles.",
      features: ["Premium Fleece", "Custom Prints", "Varsity Jackets", "Small Batch Available"],
      images: [streethoodieImage, streethoodies1Image, festiveImage],
      link: "/retailer-solutions"
    },
    {
      id: "uniforms",
      name: "Professional Uniforms",
      description: "Complete uniform solutions for schools, corporates, healthcare, and hospitality sectors with custom branding.",
      features: ["Durable Fabrics", "Professional Finish", "Custom Logos", "Bulk Discounts"],
      images: [healthcareImage, corporateImage, schoolImage],
      link: "/corporate-wear"
    },
    {
      id: "festive-wear",
      name: "Festive & Special Occasion",
      description: "Elegant garments for festivals, celebrations, and special events. Traditional designs with modern comfort.",
      features: ["Rich Fabrics", "Intricate Details", "Custom Designs", "Limited Editions"],
      images: [festiveImage, festive1Image, casualImage],
      link: "/festive-collection"
    }
  ];

  const materials = [
    { name: "100% Cotton", description: "Soft, breathable, natural comfort" },
    { name: "Cotton-Poly Blends", description: "Durable with easy care" },
    { name: "Polyester Dry-Fit", description: "Moisture-wicking performance" },
    { name: "Organic Cotton", description: "Eco-friendly and sustainable" },
    { name: "Recycled Blends", description: "Environmentally conscious" },
    { name: "Premium Fleece", description: "Warm and comfortable" }
  ];

  const customization = [
    { name: "Screen Printing", icon: "🎨" },
    { name: "Embroidery", icon: "🧵" },
    { name: "Heat Transfer", icon: "🔥" },
    { name: "Sublimation", icon: "✨" },
    { name: "Custom Tags", icon: "🏷️" },
    { name: "Custom Packaging", icon: "📦" }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section 
          className="relative h-[60vh] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-primary/70"></div>
          <div className="relative z-10 text-center text-primary-foreground animate-fade-in px-4">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-4">
              Our Products
            </h1>
            <p className="text-xl sm:text-2xl opacity-90 max-w-3xl mx-auto">
              Premium knitted garments crafted with precision, quality, and care
            </p>
          </div>
        </section>

        {/* Product Categories Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
                Product Categories
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore our comprehensive range of knitted garments for every need
              </p>
            </div>

            <div className="space-y-24">
              {productCategories.map((category, index) => (
                <div 
                  key={category.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Images Grid */}
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="col-span-2 animate-slide-up">
                        <img
                          src={category.images[0]}
                          alt={`${category.name} - Main`}
                          className="rounded-lg shadow-lg w-full h-[300px] sm:h-[350px] object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
                        <img
                          src={category.images[1]}
                          alt={`${category.name} - Detail 1`}
                          className="rounded-lg shadow-md w-full h-[180px] sm:h-[200px] object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
                        <img
                          src={category.images[2]}
                          alt={`${category.name} - Detail 2`}
                          className="rounded-lg shadow-md w-full h-[180px] sm:h-[200px] object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`animate-fade-in ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
                      {category.name}
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {category.description}
                    </p>
                    
                    {/* Features */}
                    <div className="grid grid-cols-2 gap-3 mb-8">
                      {category.features.map((feature, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center gap-2 text-sm text-foreground"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link to={category.link}>
                      <Button 
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      >
                        View Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Materials Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Premium Materials
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We use only the finest fabrics to ensure comfort, durability, and quality
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {materials.map((material, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-soft hover:shadow-hover transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h4 className="text-xl font-serif font-bold text-primary mb-2">
                    {material.name}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {material.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Customization Options */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Customization Options
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Make your garments truly yours with our comprehensive customization services
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
              {customization.map((option, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-6 text-center shadow-soft hover:shadow-hover hover:scale-105 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-3">{option.icon}</div>
                  <h4 className="text-sm font-semibold text-primary">
                    {option.name}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Let's discuss your garment requirements and create something exceptional together
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                variant="secondary"
                className="bg-white text-primary hover:bg-white/90"
                asChild
              >
                <Link to="/humanlly-plus">Join Humanlly+</Link>
              </Button>
              <Button 
                size="lg"
                className="bg-secondary text-primary hover:bg-secondary/90 border-2 border-secondary"
                asChild
              >
                <a href={`mailto:support@humanlly.com`}>Contact Us</a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
