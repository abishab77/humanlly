import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import CatalogDownload from "@/components/CatalogDownload";
import Index from "./pages/Index";
import Collections from "./pages/Collections";
import Sectors from "./pages/Sectors";
import Products from "./pages/Products";
import Portfolio from "./pages/Portfolio";
import Blog from "./pages/Blog";
import Careers from "./pages/Careers";
import HumanlllyPlus from "./pages/HumanlllyPlus";
import RetailerSolutions from "./pages/RetailerSolutions";
import CorporateWear from "./pages/CorporateWear";
import CorporateGifting from "./pages/CorporateGifting";
import FestiveCollection from "./pages/FestiveCollection";
import AdvancedTextiles from "./pages/AdvancedTextiles";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <CatalogDownload />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/sectors" element={<Sectors />} />
          <Route path="/products" element={<Products />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/humanlly-plus" element={<HumanlllyPlus />} />
          <Route path="/retailer-solutions" element={<RetailerSolutions />} />
          <Route path="/corporate-wear" element={<CorporateWear />} />
          <Route path="/corporate-gifting" element={<CorporateGifting />} />
          <Route path="/festive-collection" element={<FestiveCollection />} />
          <Route path="/advanced-textiles" element={<AdvancedTextiles />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
