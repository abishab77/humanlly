import { Link, useNavigate } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { getCompanyInfo, getNavigation } from "@/data/contentManager";
import logo from "@/assets/Humally logo-blue-yellow.png";

const Footer = () => {
  const companyInfo = getCompanyInfo();
  const navigation = getNavigation();
  const navigate = useNavigate();

  // Map services to their corresponding section IDs
  const serviceLinks: Record<string, string> = {
    "Retailer Solutions": "#casual",
    "Corporate Wear": "#corporate",
    "Corporate Gifting": "/corporate-gifting",
    "Festive Collection": "#festive",
    "Advanced Textiles": "#advanced"
  };

  const handleServiceClick = (service: string, e: React.MouseEvent) => {
    e.preventDefault();
    const link = serviceLinks[service] || "";
    
    // If it's a full path (starts with /), navigate directly
    if (link.startsWith('/')) {
      navigate(link);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    // Otherwise, navigate to collections page with hash
    navigate(`/collections${link}`);
    
    // Wait for navigation, then scroll to section
    setTimeout(() => {
      if (link) {
        const element = document.querySelector(link);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }, 100);
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="bg-white rounded-lg p-3 inline-block mb-4">
              <img src={logo} alt={companyInfo.name} className="h-10" />
            </div>
            <p className="text-sm text-primary-foreground/80 mb-4">
              {companyInfo.tagline}
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {navigation.main.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          {/* <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {navigation.footer.services.map((service, index) => (
                <li key={index} className="text-primary-foreground/80">{service}</li>
              ))}
            </ul>
          </div> */}
          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {navigation.footer.services.map((service, index) => (
                <li key={index}>
                  <a
                    href={serviceLinks[service]?.startsWith('/') ? serviceLinks[service] : `/collections${serviceLinks[service] || ""}`}
                    onClick={(e) => handleServiceClick(service, e)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors cursor-pointer"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>


          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80">
                  {companyInfo.location}
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span className="text-primary-foreground/80">{companyInfo.contact.phone}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span className="text-primary-foreground/80">{companyInfo.contact.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
          <p>&copy; {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
