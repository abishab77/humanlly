import processImage from "@/assets/process.jpg";

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Design & Innovation",
      description:
        "Our creative team blends traditional craftsmanship with modern design thinking to create timeless pieces.",
    },
    {
      number: "02",
      title: "Sustainable Sourcing",
      description:
        "We carefully select eco-friendly fabrics from ethical suppliers who share our commitment to quality.",
    },
    {
      number: "03",
      title: "Expert Craftsmanship",
      description:
        "Skilled artisans bring each design to life with precision, care, and years of expertise.",
    },
    {
      number: "04",
      title: "Quality Assurance",
      description:
        "Every dress undergoes rigorous quality checks to ensure it meets our exacting standards.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
            Our Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Where innovation meets emotion, and technology embraces tradition
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative animate-slide-up">
            <img
              src={processImage}
              alt="Manufacturing process"
              className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl" />
          </div>

          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="flex gap-6 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center">
                    <span className="text-2xl font-serif font-bold text-primary">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
