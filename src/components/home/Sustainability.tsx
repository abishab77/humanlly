import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-fabric.jpg";
import { getSustainability } from "@/data/contentManager";

const Sustainability = () => {
  const sustainability = getSustainability();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Image */}
          <div className="animate-slide-up order-2 lg:order-1">
            <img
              src={heroImage}
              alt="Sustainable textile manufacturing"
              className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          {/* Right side - Text */}
          <div className="animate-fade-in order-1 lg:order-2">
            <span className="text-sm font-semibold text-primary bg-accent px-4 py-2 rounded-full inline-block mb-6">
              Our Commitment
            </span>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
              {sustainability.title}
            </h2>
            {sustainability.description.map((paragraph, index) => (
              <p key={index} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all group"
            >
              Know More
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sustainability;