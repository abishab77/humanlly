import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Star, Crown, Zap, Phone, User, Mail } from "lucide-react";
import { getHumanlllyPlusContent } from "@/data/contentManager";
import { useState } from "react";
import corporateImg from "@/assets/corporate-collection.jpg";
import sportImg from "@/assets/schoolsports.jpg";
import streethoodieImg from "@/assets/streethoodies.jpg";
import healthcareImg from "@/assets/healthcare.jpg";

const HumanlllyPlus = () => {
  const content = getHumanlllyPlusContent();
  
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: ""
  });
  
  const [errors, setErrors] = useState({
    name: "",
    mobile: "",
    email: ""
  });
  
  const validateForm = () => {
    const newErrors = {
      name: "",
      mobile: "",
      email: ""
    };
    
    let isValid = true;
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
      isValid = false;
    }
    
    // Mobile validation (Indian format)
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
      isValid = false;
    } else if (!mobileRegex.test(formData.mobile.trim())) {
      newErrors.mobile = "Enter valid 10-digit mobile number";
      isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Enter valid email address";
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form submitted:", formData);
      // Handle form submission here
      alert("Thank you! We'll contact you soon.");
      setFormData({ name: "", mobile: "", email: "" });
      setErrors({ name: "", mobile: "", email: "" });
    }
  };
  
  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-amber-600 via-yellow-500 to-amber-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center bg-white/30 backdrop-blur-md rounded-full px-6 py-2 mb-6">
              <span className="text-sm font-medium">{content.hero.badge}</span>
            </div>
            <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6">
              {content.hero.title.split('+')[0]}<span className="text-amber-400">+</span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              {content.hero.subtitle}
            </p>
            <Button 
              size="lg" 
              onClick={() => {
                const formSection = document.getElementById('partnership-form');
                formSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="bg-white text-amber-700 hover:bg-amber-100 px-8 py-6 text-lg font-semibold transition-all hover:shadow-lg"
            >
              {content.hero.primaryButton}
            </Button>
          </div>
        </section>

        {/* Partner Tiers Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif font-bold text-amber-700 mb-4">
                {content.partnerTiers.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {content.partnerTiers.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {content.partnerTiers.tiers.map((tier, index) => (
                <div 
                  key={index} 
                  className={`rounded-2xl shadow-lg p-8 relative ${tier.color} ${
                    tier.popular ? 'transform scale-105 shadow-xl' : ''
                  }`}
                >
                  {tier.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg">
                        ⭐ Most Popular
                      </div>
                    </div>
                  )}
                  
                  <div className={`${tier.headerColor} text-white rounded-lg p-4 mb-6 text-center`}>
                    <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                    <p className="text-sm opacity-90">Eligibility: {tier.eligibility}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className={`text-lg font-semibold ${tier.textColor} mb-3`}>Core Benefits</h4>
                    <ul className="space-y-2">
                      {tier.coreBenefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <Check className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <h4 className={`text-lg font-semibold ${tier.textColor} mb-3`}>Cash Benefits</h4>
                    <ul className="space-y-2">
                      {tier.cashBenefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex} className="flex items-start">
                          <Star className="w-4 h-4 text-amber-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    onClick={() => {
                      const formSection = document.getElementById('partnership-form');
                      formSection?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`w-full py-3 font-semibold transition-all ${
                      tier.popular 
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 hover:shadow-lg' 
                        : 'bg-amber-100 text-amber-700 hover:bg-amber-200 hover:shadow-md'
                    }`}
                  >
                    {tier.popular ? 'Apply Now' : 'Apply for Partnership'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Summary Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary mb-4">
                {content.benefits.title}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                {content.benefits.subtitle}
              </p>
            </div>

            <div className="space-y-12 max-w-5xl mx-auto">
              {content.benefits.features.map((feature, index) => {
                const IconComponent = feature.icon === 'Zap' ? Zap : 
                                    feature.icon === 'Star' ? Star :
                                    feature.icon === 'Crown' ? Crown : Check;
                
                const images = [
                  corporateImg,
                  sportImg,
                  streethoodieImg,
                  healthcareImg
                ];
                
                const isEven = index % 2 === 0;
                
                return (
                  <div key={index} className={`grid lg:grid-cols-2 gap-8 items-center ${index !== 0 ? 'pt-8 border-t border-border' : ''}`}>
                    {/* Image */}
                    <div className={`${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                      <div className="relative h-64 rounded-lg overflow-hidden shadow-lg">
                        <img
                          src={images[index]}
                          alt={feature.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent"></div>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className={`${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                      <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-secondary to-accent rounded-full mb-4">
                        <IconComponent className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-2xl font-serif font-bold text-primary mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-700 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif font-bold mb-6">
                {content.cta.title}
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                {content.cta.subtitle}
              </p>
            </div>
            
            {/* Partnership Form */}
            <div id="partnership-form" className="max-w-2xl mx-auto scroll-mt-24">
              <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
                <h3 className="text-2xl font-serif font-bold text-amber-700 mb-6 text-center">
                  Apply for Partnership
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <div>
                    <Label htmlFor="name" className="text-gray-700 font-medium flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-amber-600" />
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className={`border-2 ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:border-amber-500 text-gray-900`}
                    />
                    {errors.name && (
                      <p className="text-red-600 text-sm mt-1 font-medium">{errors.name}</p>
                    )}
                  </div>

                  {/* Mobile Field */}
                  <div>
                    <Label htmlFor="mobile" className="text-gray-700 font-medium flex items-center gap-2 mb-2">
                      <Phone className="w-4 h-4 text-amber-600" />
                      Mobile Number
                    </Label>
                    <div className="flex gap-2">
                      <select className="border-2 border-gray-300 rounded-md px-3 py-2 bg-white text-gray-900 focus:border-amber-500 focus:outline-none text-base h-[42px]">
                        <option value="+91">🇮🇳 +91</option>
                        <option value="+1">🇺🇸 +1</option>
                        <option value="+44">🇬🇧 +44</option>
                        <option value="+971">🇦🇪 +971</option>
                        <option value="+65">🇸🇬 +65</option>
                      </select>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
                        value={formData.mobile}
                        onChange={(e) => handleInputChange("mobile", e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className={`flex-1 border-2 ${errors.mobile ? 'border-red-500' : 'border-gray-300'} focus:border-amber-500 text-gray-900`}
                      />
                    </div>
                    {errors.mobile && (
                      <p className="text-red-600 text-sm mt-1 font-medium">{errors.mobile}</p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-medium flex items-center gap-2 mb-2">
                      <Mail className="w-4 h-4 text-amber-600" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className={`border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:border-amber-500 text-gray-900`}
                    />
                    {errors.email && (
                      <p className="text-red-600 text-sm mt-1 font-medium">{errors.email}</p>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Button 
                      type="button"
                      size="lg" 
                      variant="outline"
                      className="border border-amber-600 text-amber-700 hover:bg-amber-50 font-semibold py-6 text-base sm:text-lg flex items-center justify-center"
                    >
                      <Phone className="w-5 h-5 mr-2 flex-shrink-0" />
                      <span>Contact Us</span>
                    </Button>
                    <Button 
                      type="submit"
                      size="lg" 
                      className="bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-700 hover:to-yellow-600 text-white font-semibold py-6 text-base sm:text-lg shadow-lg flex items-center justify-center"
                    >
                      <span>Submit Application</span>
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HumanlllyPlus;