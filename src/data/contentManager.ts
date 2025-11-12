// Content management utility to access centralized content
import { siteContent } from './content';

export class ContentManager {
  // Get company information
  static getCompanyInfo() {
    return siteContent.company;
  }

  // Get hero section content
  static getHeroContent() {
    return siteContent.hero;
  }

  // Get about section content
  static getAboutContent() {
    return siteContent.about;
  }

  // Get core values
  static getValues() {
    return siteContent.values;
  }

  // Get services/what we do
  static getServices() {
    return siteContent.services;
  }

  // Get industries served
  static getIndustries() {
    return siteContent.industries;
  }

  // Get products information
  static getProducts() {
    return siteContent.products;
  }

  // Get technology & innovation content
  static getTechnology() {
    return siteContent.technology;
  }

  // Get sustainability content
  static getSustainability() {
    return siteContent.sustainability;
  }

  // Get success stories
  static getSuccessStories() {
    return siteContent.successStories;
  }

  // Get export markets
  static getExportMarkets() {
    return siteContent.exportMarkets;
  }

  // Get highlight banner content
  static getHighlight() {
    return siteContent.highlight;
  }

  // Get blog/insights content
  static getBlogContent() {
    return siteContent.blog;
  }

  // Get navigation items
  static getNavigation() {
    return siteContent.navigation;
  }

  // Get SEO/meta information
  static getSEO() {
    return siteContent.seo;
  }

  // Get Humanlly+ content
  static getHumanlllyPlusContent() {
    return siteContent.humanlllyPlus;
  }

  // Get contact information
  static getContactInfo() {
    return siteContent.company.contact;
  }

  // Get all content (useful for debugging or bulk operations)
  static getAllContent() {
    return siteContent;
  }

  // Update specific content section (for future admin features)
  static updateContent(section: string, newContent: any) {
    // This would be used for dynamic content updates
    // Currently returns the existing content since we're using static data
    console.warn('Content updates require rebuilding the application');
    return siteContent;
  }
}

// Export individual content getters for convenience
export const getCompanyInfo = () => ContentManager.getCompanyInfo();
export const getHeroContent = () => ContentManager.getHeroContent();
export const getAboutContent = () => ContentManager.getAboutContent();
export const getServices = () => ContentManager.getServices();
export const getSustainability = () => ContentManager.getSustainability();
export const getBlogContent = () => ContentManager.getBlogContent();
export const getNavigation = () => ContentManager.getNavigation();
export const getContactInfo = () => ContentManager.getContactInfo();
export const getHumanlllyPlusContent = () => ContentManager.getHumanlllyPlusContent();

export default ContentManager;