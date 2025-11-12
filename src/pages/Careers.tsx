import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart, Users, Sparkles, TrendingUp, Award, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-fabric.jpg";

const Careers = () => {
  const benefits = [
    {
      icon: Heart,
      title: "Work with Purpose",
      description:
        "Be part of a team that values craftsmanship, sustainability, and positive impact.",
    },
    {
      icon: Users,
      title: "Collaborative Culture",
      description:
        "Join a supportive family of makers where creativity and teamwork thrive.",
    },
    {
      icon: TrendingUp,
      title: "Growth Opportunities",
      description:
        "Continuous learning and career development in a growing organization.",
    },
    {
      icon: Award,
      title: "Competitive Benefits",
      description:
        "Fair compensation, health benefits, and work-life balance initiatives.",
    },
  ];

  const openPositions = [
    {
      title: "Senior Fashion Designer",
      department: "Design",
      location: "Textile City",
      type: "Full-time",
    },
    {
      title: "Production Manager",
      department: "Manufacturing",
      location: "Textile City",
      type: "Full-time",
    },
    {
      title: "Quality Assurance Specialist",
      department: "Quality Control",
      location: "Textile City",
      type: "Full-time",
    },
    {
      title: "Marketing Coordinator",
      department: "Marketing",
      location: "Remote / Hybrid",
      type: "Full-time",
    },
    {
      title: "Textile Artisan",
      department: "Craftsmanship",
      location: "Textile City",
      type: "Full-time",
    },
    {
      title: "Customer Success Manager",
      department: "Customer Relations",
      location: "Remote",
      type: "Full-time",
    },
  ];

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

        {/* Why Join Us */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Why Join LoveDress?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We believe in creating an environment where passion meets purpose
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="text-center animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="bg-accent rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-serif font-bold text-primary mb-12 text-center">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-card rounded-xl p-6 shadow-lg">
                  <Sparkles className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Excellence
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    We pursue the highest standards in everything we create, from
                    design to delivery.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-lg">
                  <Heart className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Compassion
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    We care deeply about our team, customers, and the communities we
                    serve.
                  </p>
                </div>
                <div className="bg-card rounded-xl p-6 shadow-lg">
                  <Globe className="h-10 w-10 text-primary mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Sustainability
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    We're committed to ethical practices and environmental
                    responsibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-primary mb-4">
                Open Positions
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find your place in our growing family
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {openPositions.map((position, index) => (
                <div
                  key={position.title}
                  className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-primary mb-2">
                        {position.title}
                      </h3>
                      <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center">
                          <span className="font-medium mr-1">Department:</span>
                          {position.department}
                        </span>
                        <span className="flex items-center">
                          <span className="font-medium mr-1">Location:</span>
                          {position.location}
                        </span>
                        <span className="flex items-center">
                          <span className="font-medium mr-1">Type:</span>
                          {position.type}
                        </span>
                      </div>
                    </div>
                    <Button variant="default">Apply Now</Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-accent to-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
              Don't See Your Role?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We're always looking for talented, passionate individuals. Send us your
              resume and tell us why you'd love to join our family.
            </p>
            <Button size="lg" variant="default">
              Send Your Resume
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Careers;
