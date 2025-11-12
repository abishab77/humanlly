import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import casualImage from "@/assets/casual-collection.jpg";
import festiveImage from "@/assets/festive-collection.jpg";
import corporateImage from "@/assets/corporate-collection.jpg";

const CollectionsPreview = () => {
  const collections = [
    {
      title: "Casual Elegance",
      description: "Effortless style for everyday moments",
      image: casualImage,
      link: "/collections#casual",
    },
    {
      title: "Festive Glamour",
      description: "Celebrate life's special occasions",
      image: festiveImage,
      link: "/collections#festive",
    },
    {
      title: "Corporate Collection",
      description: "Professional style with comfort",
      image: corporateImage,
      link: "/collections#corporate",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
            Our Collections
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover dresses designed for every chapter of your life
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {collections.map((collection, index) => (
            <Link
              key={collection.title}
              to={collection.link}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="aspect-[3/4] relative">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground">
                <h3 className="text-2xl font-serif font-bold mb-2">
                  {collection.title}
                </h3>
                <p className="text-primary-foreground/90 mb-4">
                  {collection.description}
                </p>
                <span className="inline-flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform duration-300">
                  View Collection →
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center animate-fade-in">
          <Button size="lg" variant="outline" className="bg-white hover:bg-white hover:border-primary transition-colors" asChild>
            <Link to="/collections">View All Collections</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CollectionsPreview;
