import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Clock, User, Tag } from "lucide-react";
import heroImage from "@/assets/floating-threads.jpg";

const Blog = () => {
  const blogPosts = [
    {
      title: "The Art of Sustainable Fashion",
      excerpt:
        "Discover how we blend eco-friendly practices with timeless elegance in every piece we create. Our commitment to sustainability goes beyond just words.",
      date: "March 15, 2024",
      readTime: "5 min read",
      author: "Sarah Mitchell",
      category: "Sustainability",
    },
    {
      title: "Care Tips for Your Favorite Dresses",
      excerpt:
        "Learn the secrets to making your beloved dresses last for years while maintaining their beauty and softness. Professional care tips from our experts.",
      date: "March 10, 2024",
      readTime: "4 min read",
      author: "Emily Carter",
      category: "Care Guide",
    },
    {
      title: "Spring 2024 Trends: What We're Loving",
      excerpt:
        "From soft pastels to flowing silhouettes, explore the trends shaping this season's collection and how to incorporate them into your wardrobe.",
      date: "March 5, 2024",
      readTime: "6 min read",
      author: "Jessica Thompson",
      category: "Trends",
    },
    {
      title: "Behind the Scenes: A Day at Our Studio",
      excerpt:
        "Join us for an intimate look at the craftsmanship, creativity, and care that goes into every dress we create. Meet the artisans behind your favorite pieces.",
      date: "February 28, 2024",
      readTime: "7 min read",
      author: "Maria Rodriguez",
      category: "Behind the Scenes",
    },
    {
      title: "The History of Textile Craftsmanship",
      excerpt:
        "Explore the rich heritage of textile making and how traditional techniques inspire our modern designs. A journey through time and culture.",
      date: "February 20, 2024",
      readTime: "8 min read",
      author: "Priya Sharma",
      category: "Heritage",
    },
    {
      title: "Styling Guide: Dress for Every Occasion",
      excerpt:
        "Master the art of dressing for any event with our comprehensive styling guide. From casual to formal, we've got you covered.",
      date: "February 15, 2024",
      readTime: "6 min read",
      author: "Sophie Anderson",
      category: "Style Guide",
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

        {/* Blog Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <article
                  key={post.title}
                  className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Image Placeholder */}
                  <div className="h-56 bg-gradient-to-br from-accent to-secondary relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-300" />
                  </div>

                  <div className="p-6">
                    {/* Category Badge */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center text-xs font-semibold text-primary bg-accent px-3 py-1 rounded-full">
                        <Tag className="h-3 w-3 mr-1" />
                        {post.category}
                      </span>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="h-3 w-3 mr-1" />
                        {post.readTime}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-serif font-semibold text-primary mb-3 hover:text-primary/80 cursor-pointer transition-colors">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <User className="h-3 w-3 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {post.date}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 bg-gradient-to-br from-accent to-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
                Stay Inspired
              </h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our newsletter for the latest stories, style tips, and
                exclusive insights from our studio.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-6 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary flex-1 max-w-md"
                />
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
