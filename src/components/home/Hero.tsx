import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-fabric.jpg";
import { getHeroContent } from "@/data/contentManager";

const Hero = () => {
  const heroContent = getHeroContent();

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background - Using image as fallback */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Dark overlay for text visibility */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto animate-fade-in">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          {heroContent.title}
          <br />
          {heroContent.subtitle}
        </h1>
        <p className="text-xl sm:text-2xl text-white/90 mb-12 font-light">
          {heroContent.description}
        </p>
        <Link to={heroContent.ctaLink}>
          <Button 
            size="lg" 
            className="bg-white text-navy hover:bg-white/90 px-10 py-6 text-lg rounded-sm shadow-lg hover:shadow-xl transition-all font-medium"
          >
            {heroContent.ctaText}
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
