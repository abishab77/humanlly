import { Button } from "@/components/ui/button";
import { Handshake, TrendingUp, Globe, HeartHandshake } from "lucide-react";

const Partnership = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-6">
              Partner With Us
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Let's create something beautiful together. We're looking for
              like-minded businesses who share our values of quality, sustainability,
              and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="animate-slide-up">
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Handshake className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">
                B2B Wholesale
              </h4>
              <p className="text-sm text-muted-foreground">
                Competitive pricing for retailers
              </p>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">
                White Label
              </h4>
              <p className="text-sm text-muted-foreground">
                Custom branding solutions
              </p>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">
                Distribution
              </h4>
              <p className="text-sm text-muted-foreground">
                Global reach, local service
              </p>
            </div>

            <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <HeartHandshake className="h-8 w-8 text-primary" />
              </div>
              <h4 className="font-semibold text-primary mb-2">
                Collaboration
              </h4>
              <p className="text-sm text-muted-foreground">
                Co-create unique collections
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-accent to-secondary rounded-2xl p-8 sm:p-12 animate-fade-in">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-primary mb-4">
              Ready to Start a Partnership?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join our network of partners and bring exceptional quality to your
              customers. We provide support every step of the way.
            </p>
            <Button size="lg" variant="default">
              Let's Collaborate
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnership;
