import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import casualImage from "@/assets/casual-collection.jpg";
import corporateImage from "@/assets/corporate-collection.jpg";
import festiveImage from "@/assets/festive-collection.jpg";
import sportImage from "@/assets/schoolsports.jpg";
import streethoodie from "@/assets/streethoodies.jpg";
import healthcareImage from "@/assets/healthcare.jpg";
import { getServices } from "@/data/contentManager";

const WhatWeDo = () => {
  const services = getServices();

  // Map images to services (you can adjust this mapping as needed)
  const serviceImages = [corporateImage, sportImage, streethoodie, healthcareImage];

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
            What We Do
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            End-to-end knitted garment solutions for businesses, schools, and brands
          </p>
        </div>

        {/* Horizontal scrollable cards */}
        <div className="relative max-w-5xl mx-auto">
          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory custom-scrollbar">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex-none w-[350px] snap-start group"
              >
                <div className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-hover transition-all duration-300 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={serviceImages[index]}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 flex-1">
                      {service.description}
                    </p>
                    <Link to={service.link}>
                      <Button 
                        variant="outline" 
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        Know More
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
};

export default WhatWeDo;