import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Users, Award, Sparkles } from "lucide-react";
import corporateImage from "@/assets/corporate-collection.jpg";

const CorporateSection = () => {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <Badge className="mb-4 bg-primary text-primary-foreground">
              ✨ Special Corporate Offer
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-6">
              Corporate Collection
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Elevate your organization's professional image with our bespoke
              corporate dress collection. Designed for companies, schools, and
              organizations that value elegance, comfort, and unity.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">
                    Bulk Orders
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Special pricing for large orders
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">
                    Customization
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Tailored to your brand identity
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">
                    Premium Quality
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Durable, comfortable fabrics
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-primary/10 rounded-lg p-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">
                    Fast Delivery
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Reliable timelines guaranteed
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-primary text-primary-foreground rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium mb-1">Limited Time Offer</p>
                  <p className="text-2xl font-bold">Up to 25% Off</p>
                  <p className="text-sm opacity-90">on bulk corporate orders</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-bold">25%</div>
                  <div className="text-sm">DISCOUNT</div>
                </div>
              </div>
            </div>

            <Button size="lg" variant="default" className="w-full sm:w-auto">
              Get Your Corporate Quote Today
            </Button>
          </div>

          <div className="relative animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <img
              src={corporateImage}
              alt="Corporate collection"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 bg-secondary rounded-xl p-6 shadow-xl max-w-xs">
              <p className="text-sm text-muted-foreground mb-2">
                Trusted by 500+ organizations
              </p>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    className="h-5 w-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                "Outstanding quality and service"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateSection;
