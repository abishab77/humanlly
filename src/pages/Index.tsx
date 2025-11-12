import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import ProductCategoryNav from "@/components/home/ProductCategoryNav";
import About from "@/components/home/About";
import HighlightBanner from "@/components/home/HighlightBanner";
import WhatWeDo from "@/components/home/WhatWeDo";
import Sustainability from "@/components/home/Sustainability";
import BlogPreview from "@/components/home/BlogPreview";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProductCategoryNav />
        <About />
        <WhatWeDo />
        <Sustainability />
        <BlogPreview />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
