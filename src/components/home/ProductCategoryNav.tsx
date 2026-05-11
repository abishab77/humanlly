import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";

const ProductCategoryNav = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  
  const categories = [
    { name: "Our Services", link: "/collections" },
    { name: "T-Shirts", link: "/collections#tshirts" },
    { name: "Uniforms", link: "/collections#uniforms" },
    { name: "Corporate Wear", link: "/collections#corporate" },
    { name: "Advanced Textiles", link: "/collections#advanced" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Trigger animation every time element enters or leaves viewport
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" // Trigger slightly before it's fully visible
      }
    );

    const currentNav = navRef.current;
    if (currentNav) {
      observer.observe(currentNav);
    }

    return () => {
      if (currentNav) {
        observer.unobserve(currentNav);
      }
    };
  }, []);

  return (
    <nav 
      ref={navRef}
      className="bg-background border-b border-border sticky top-20 z-40 shadow-sm mb-8"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-center space-x-8 overflow-x-auto scrollbar-hide">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={category.link}
              className={`text-foreground hover:text-primary font-medium text-sm whitespace-nowrap relative group transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms' }}
            >
              {category.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default ProductCategoryNav;