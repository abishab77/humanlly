import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import corporateImage from "@/assets/corporate-collection.jpg";
import schoolImage from "@/assets/schoolsports.jpg";
import healthcareImage from "@/assets/healthcare.jpg";
import retailImage from "@/assets/retail.jpg";
import casualImage from "@/assets/casual-collection.jpg";
import heroImage from "@/assets/hero-fabric1.jpg";

const Sectors = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section 
          className="relative h-[50vh] flex items-center justify-center overflow-hidden"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-primary/70"></div>
          <div className="relative z-10 text-center text-primary-foreground animate-fade-in px-4">
            <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-4">
              Industries We Serve
            </h1>
            <p className="text-xl sm:text-2xl opacity-90 max-w-3xl mx-auto">
              Tailored garment solutions for diverse sectors across India and beyond
            </p>
          </div>
        </section>

        {/* IT & Corporate Sector */}
        <section id="it-corporate" className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={corporateImage}
                  alt="IT & Corporate Sector"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  IT & Corporate Sector
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Professional uniforms and branded apparel for IT companies, startups, and 
                  corporate offices. From casual Friday t-shirts to formal polo uniforms, 
                  we help tech companies build their brand identity through quality garments.
                </p>
                <p className="text-muted-foreground mb-8">
                  Trusted by leading companies like Zoho Corporation for consistent quality, 
                  on-time delivery, and precise brand representation through embroidery and printing.
                </p>
                <Link 
                  to="/corporate-wear"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Schools & Educational Institutions */}
        <section id="schools" className="py-20 bg-secondary/30 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Schools & Educational Institutions
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Durable, comfortable uniforms and sportswear for schools, colleges, and 
                  educational institutions. We understand the importance of quality fabrics 
                  that withstand daily wear while keeping students comfortable.
                </p>
                <p className="text-muted-foreground mb-8">
                  Breathable, fade-resistant materials perfect for active students. Our partnership 
                  with institutions like Green Park International School demonstrates our commitment 
                  to quality and reliability.
                </p>
                <div className="bg-white rounded-lg p-6 mb-6 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      BULK PRICING
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary mb-1">Special Rates</p>
                  <p className="text-sm text-muted-foreground">for Educational Institutions</p>
                </div>
                <Link 
                  to="/collections#school"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
              <div className="animate-slide-up order-1 lg:order-2">
                <img
                  src={schoolImage}
                  alt="Schools & Educational Institutions"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Healthcare & Pharmaceutical */}
        <section id="healthcare" className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={healthcareImage}
                  alt="Healthcare & Pharmaceutical"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Healthcare & Pharmaceutical
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Specialized uniforms for hospitals, clinics, pharmaceutical companies, and 
                  healthcare facilities. Our garments prioritize hygiene, comfort, and 
                  professional appearance with easy-care fabrics.
                </p>
                <p className="text-muted-foreground mb-8">
                  Antimicrobial fabrics, stain-resistant finishes, and breathable materials 
                  designed for long shifts. Available in standard medical colors with custom 
                  embroidery for departments and staff identification.
                </p>
                <Link 
                  to="/collections#healthcare"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Restaurants & Hospitality */}
        <section id="restaurants" className="py-20 bg-secondary/30 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Restaurants & Hospitality
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Professional uniforms for restaurants, hotels, cafes, and hospitality 
                  businesses. Create a cohesive brand experience with custom-designed 
                  uniforms that reflect your establishment's personality.
                </p>
                <p className="text-muted-foreground mb-8">
                  From chef coats and server aprons to front-desk attire, we provide 
                  comfortable, durable uniforms that withstand the demands of the hospitality 
                  industry while maintaining a polished appearance.
                </p>
                <Link 
                  to="/collections#hospitality"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
              <div className="animate-slide-up order-1 lg:order-2">
                <img
                  src={retailImage}
                  alt="Restaurants & Hospitality"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Sports & Events */}
        <section id="sports" className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={schoolImage}
                  alt="Sports & Events"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Sports & Events
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  High-performance sportswear and event merchandise for marathons, tournaments, 
                  and sporting events. Moisture-wicking, breathable fabrics designed for 
                  athletes and active participants.
                </p>
                <p className="text-muted-foreground mb-8">
                  Successfully delivered 3,000+ dry-fit t-shirts for Chennai Runners Marathon 
                  with multi-color sponsor prints, meeting strict deadlines with exceptional quality.
                </p>
                <div className="bg-white rounded-lg p-6 mb-6 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full">
                      FAST TURNAROUND
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary mb-1">10-15 Days</p>
                  <p className="text-sm text-muted-foreground">for Event Orders</p>
                </div>
                <Link 
                  to="/collections#sports"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Retail & Fashion Brands */}
        <section id="retail" className="py-20 bg-secondary/30 border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Retail & Fashion Brands
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Manufacturing partner for clothing brands, streetwear labels, and retail 
                  businesses. We support both small-batch creative runs and bulk production 
                  with flexible MOQ options.
                </p>
                <p className="text-muted-foreground mb-8">
                  From concept to delivery, we help fashion brands bring their designs to life 
                  with quality manufacturing, custom branding, and reliable timelines. Perfect 
                  for startups and established brands alike.
                </p>
                <Link 
                  to="/retailer-solutions"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
              <div className="animate-slide-up order-1 lg:order-2">
                <img
                  src={casualImage}
                  alt="Retail & Fashion Brands"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* NGOs & Non-Profits */}
        <section id="ngos" className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={corporateImage}
                  alt="NGOs & Non-Profits"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  NGOs & Non-Profits
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Affordable, quality uniforms and branded apparel for NGOs, non-profit 
                  organizations, and social enterprises. We offer special pricing for 
                  organizations working towards social causes.
                </p>
                <p className="text-muted-foreground mb-8">
                  Sustainable fabric options, ethical production practices, and flexible 
                  payment terms to support organizations making a difference in communities.
                </p>
                <div className="bg-white rounded-lg p-6 mb-6 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full">
                      SPECIAL PRICING
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary mb-1">Discounted Rates</p>
                  <p className="text-sm text-muted-foreground">for Non-Profit Organizations</p>
                </div>
                <Link 
                  to="/collections"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Sectors;
