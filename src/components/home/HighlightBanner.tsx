import ContentManager from "@/data/contentManager";

const HighlightBanner = () => {
  const highlight = ContentManager.getHighlight();

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Dark background with subtle pattern */}
      <div className="absolute inset-0 bg-navy"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy to-primary/90"></div>
      
      {/* Animated line */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white to-transparent animate-pulse"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-4 animate-fade-in">
          {highlight.title}
          <br />
          {highlight.subtitle}
        </h2>
        <div className="w-32 h-1 bg-white/50 mx-auto mt-8 animate-pulse"></div>
      </div>
    </section>
  );
};

export default HighlightBanner;