import { useState } from "react";
import { Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const CatalogDownload = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError("Email is required");
      return;
    } else if (!emailRegex.test(email.trim())) {
      setError("Enter valid email address");
      return;
    }
    
    // Handle download logic here
    console.log("Download catalog for:", email);
    alert("Thank you! Your catalog will be sent to " + email);
    setEmail("");
    setError("");
    setIsOpen(false);
  };

  return (
    <>
      {/* Fixed Download Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-secondary hover:bg-accent text-primary rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 group"
        aria-label="Download Catalog"
      >
        <Download className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-md text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Download Catalog
        </span>
      </button>

      {/* Popup Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Transparent Background Overlay */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Modal Content */}
          <div className="relative bg-background rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in text-center">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Header */}
            <div className="mb-6 flex flex-col items-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full mb-4">
                <Download className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-serif font-bold text-primary mb-2">
                Download Our Catalog
              </h2>
              <p className="text-muted-foreground">
                Enter your email to receive our latest product catalog
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="catalog-email" className="text-foreground font-medium mb-2 block">
                  Email Address
                </Label>
                <Input
                  id="catalog-email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  className={`border-2 ${error ? 'border-red-500' : 'border-border'} focus:border-primary text-foreground`}
                />
                {error && (
                  <p className="text-red-600 text-sm mt-1 font-medium">{error}</p>
                )}
              </div>

              <Button 
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg"
              >
                Download Catalog
              </Button>
            </form>

            {/* Footer Note */}
            <p className="text-xs text-muted-foreground mt-4 text-center">
              By submitting this form, you agree to our <a href="/terms" className="underline hover:text-primary">Terms and Conditions</a>.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default CatalogDownload;
