import { ArrowRight } from "lucide-react";
import processImage from "@/assets/process.jpg";
import { getAboutContent } from "@/data/contentManager";

const About = () => {
  const aboutContent = getAboutContent();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Text */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary leading-tight">
                {aboutContent.title}<br />{aboutContent.subtitle}
              </h2>
              <ArrowRight className="w-8 h-8 text-primary flex-shrink-0" />
            </div>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              {aboutContent.description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right side - Image */}
          <div className="animate-slide-up">
            <img
              src={processImage}
              alt="Textile craftsmanship"
              className="rounded-lg shadow-2xl w-full h-[600px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
