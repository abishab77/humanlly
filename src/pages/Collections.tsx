import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import casualImage from "@/assets/casual-collection.jpg";
import retailImage from "@/assets/retail.jpg";
import festiveImage from "@/assets/festive-collection.jpg";
import festivImage from "@/assets/festivecolle.jpg";
import advImage from "@/assets/adv.jpg";
import corporateImage from "@/assets/corporate-collection.jpg";
import heroImage from "@/assets/hero-fabric1.jpg";

const Collections = () => {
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
              Stories from the Studio
            </h1>
            <p className="text-xl sm:text-2xl opacity-90 max-w-3xl mx-auto">
              Insights, inspiration, and craftsmanship stories from our team of passionate creators
            </p>
          </div>
        </section>

        {/* Retailer Solutions */}
        <section id="casual" className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={retailImage}
                  alt="Retailer Solutions"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Retailer Solutions
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Premium dress collections designed for retail stores, boutiques, and fashion 
                  outlets. Our casual line celebrates the beauty of simplicity—comfortable, 
                  versatile designs that your customers will love wearing every day.
                </p>
                <p className="text-muted-foreground mb-8">
                  From morning coffee runs to weekend brunches, these pieces blend comfort 
                  with understated sophistication.
                </p>
                <Link 
                  to="/retailer-solutions"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Corporate Wear */}
        <section id="corporate" className="py-20 bg-beige border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Corporate Wear
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Elevate Your Team Look — Corporate Uniforms Designed for Comfort & Class. 
                  Professional attire that empowers organizations with both elegance and 
                  practical functionality.
                </p>
                <p className="text-muted-foreground mb-8">
                  Perfect for creating a unified, polished look across your organization 
                  with custom branding and color options available.
                </p>
                <div className="bg-white rounded-lg p-6 mb-6 border-2 border-primary/20">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      SPECIAL OFFER
                    </span>
                  </div>
                  <p className="text-2xl font-bold text-primary mb-1">Up to 15% Off</p>
                  <p className="text-sm text-muted-foreground">for Bulk Orders</p>
                </div>
                <Link 
                  to="/corporate-wear"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Know More
                </Link>
              </div>
              <div className="animate-slide-up order-1 lg:order-2">
                <img
                  src={corporateImage}
                  alt="Corporate Wear"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Festive Collection */}
        <section id="festive" className="py-20 bg-background border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-slide-up">
                <img
                  src={festivImage}
                  alt="Festive Collection"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
              <div className="animate-fade-in">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Festive Collection
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Make every celebration memorable with our festive collection. These 
                  dresses are designed to capture the magic of special moments—from 
                  elegant dinner parties to grand celebrations.
                </p>
                <p className="text-muted-foreground mb-8">
                  Rich fabrics, intricate details, and timeless silhouettes that make 
                  you feel extraordinary. Luxurious materials with subtle shine that 
                  never go out of style.
                </p>
                <Link 
                  to="/festive-collection"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Advanced Textiles */}
        <section id="advanced" className="py-20 bg-secondary border-b border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-fade-in order-2 lg:order-1">
                <h2 className="text-4xl font-serif font-bold text-primary mb-6">
                  Advanced Textiles
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Innovation meets tradition in our advanced textile division. We combine 
                  cutting-edge fabric technology with time-honored craftsmanship to create 
                  materials that perform as beautifully as they look.
                </p>
                <p className="text-muted-foreground mb-8">
                  From moisture-wicking performance fabrics to eco-friendly sustainable 
                  materials, we're pushing the boundaries of what's possible in textile 
                  manufacturing.
                </p>
                <Link 
                  to="/advanced-textiles"
                  className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors font-medium"
                >
                  Know More
                </Link>
              </div>
              <div className="animate-slide-up order-1 lg:order-2">
                <img
                  src={advImage}
                  alt="Advanced Textiles"
                  className="rounded-lg shadow-lg w-full h-[500px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Collections;
