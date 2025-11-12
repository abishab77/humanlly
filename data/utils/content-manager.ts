/**
 * Content Management Utilities
 * 
 * This module provides helper functions for loading, validating, and managing
 * content data for the Humanly/Woven with Love website.
 */

import { Product, ProductCollection, ProductCategoryDefinition } from '../schema/product.types';
import { 
  validateProduct, 
  validateProductCollection, 
  validateProductCategory,
  validateProductSafe 
} from '../schema/validation';

// Content loader interfaces
export interface ContentLoader {
  loadProduct(id: string): Promise<Product | null>;
  loadProducts(category?: string): Promise<Product[]>;
  loadCollection(id: string): Promise<ProductCollection | null>;
  loadCollections(): Promise<ProductCollection[]>;
  loadCategory(id: string): Promise<ProductCategoryDefinition | null>;
  loadCategories(): Promise<ProductCategoryDefinition[]>;
}

// Content manager for operations
export interface ContentManager extends ContentLoader {
  saveProduct(product: Product): Promise<void>;
  updateProduct(id: string, updates: Partial<Product>): Promise<void>;
  deleteProduct(id: string): Promise<void>;
  saveCollection(collection: ProductCollection): Promise<void>;
  saveCategory(category: ProductCategoryDefinition): Promise<void>;
  validateProductData(data: unknown): { valid: boolean; errors?: string[] };
}

// File system implementation
export class FileSystemContentManager implements ContentManager {
  private basePath: string;

  constructor(basePath: string = './data') {
    this.basePath = basePath;
  }

  // Product operations
  async loadProduct(id: string): Promise<Product | null> {
    try {
      const filePath = `${this.basePath}/products/items/${id}.json`;
      const response = await fetch(filePath);
      if (!response.ok) return null;
      
      const data = await response.json();
      return validateProduct(data);
    } catch (error) {
      console.error(`Error loading product ${id}:`, error);
      return null;
    }
  }

  async loadProducts(category?: string): Promise<Product[]> {
    try {
      const products: Product[] = [];
      const indexPath = `${this.basePath}/products/index.json`;
      const response = await fetch(indexPath);
      
      if (!response.ok) return [];
      
      const index = await response.json();
      const productIds = category 
        ? index.categories[category] || []
        : index.all || [];

      for (const id of productIds) {
        const product = await this.loadProduct(id);
        if (product) products.push(product);
      }

      return products;
    } catch (error) {
      console.error('Error loading products:', error);
      return [];
    }
  }

  async saveProduct(product: Product): Promise<void> {
    try {
      // Validate the product data
      const validatedProduct = validateProduct(product);
      
      // Update metadata
      validatedProduct.metadata = {
        ...validatedProduct.metadata,
        updated_at: new Date().toISOString(),
      };

      // Save to file
      const filePath = `${this.basePath}/products/items/${product.id}.json`;
      await this.writeFile(filePath, JSON.stringify(validatedProduct, null, 2));
      
      // Update index
      await this.updateProductIndex(product);
    } catch (error) {
      console.error(`Error saving product ${product.id}:`, error);
      throw error;
    }
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<void> {
    const existingProduct = await this.loadProduct(id);
    if (!existingProduct) {
      throw new Error(`Product ${id} not found`);
    }

    const updatedProduct: Product = {
      ...existingProduct,
      ...updates,
      id, // Ensure ID cannot be changed
      metadata: {
        ...existingProduct.metadata,
        ...updates.metadata,
        updated_at: new Date().toISOString(),
      }
    };

    await this.saveProduct(updatedProduct);
  }

  async deleteProduct(id: string): Promise<void> {
    try {
      const filePath = `${this.basePath}/products/items/${id}.json`;
      await this.deleteFile(filePath);
      await this.removeFromProductIndex(id);
    } catch (error) {
      console.error(`Error deleting product ${id}:`, error);
      throw error;
    }
  }

  // Collection operations
  async loadCollection(id: string): Promise<ProductCollection | null> {
    try {
      const filePath = `${this.basePath}/products/collections/${id}.json`;
      const response = await fetch(filePath);
      if (!response.ok) return null;
      
      const data = await response.json();
      return validateProductCollection(data);
    } catch (error) {
      console.error(`Error loading collection ${id}:`, error);
      return null;
    }
  }

  async loadCollections(): Promise<ProductCollection[]> {
    try {
      const collections: ProductCollection[] = [];
      const indexPath = `${this.basePath}/products/collections/index.json`;
      const response = await fetch(indexPath);
      
      if (!response.ok) return [];
      
      const index = await response.json();
      
      for (const id of index.collections || []) {
        const collection = await this.loadCollection(id);
        if (collection) collections.push(collection);
      }

      return collections;
    } catch (error) {
      console.error('Error loading collections:', error);
      return [];
    }
  }

  async saveCollection(collection: ProductCollection): Promise<void> {
    try {
      const validatedCollection = validateProductCollection(collection);
      
      validatedCollection.updated_at = new Date().toISOString();
      
      const filePath = `${this.basePath}/products/collections/${collection.id}.json`;
      await this.writeFile(filePath, JSON.stringify(validatedCollection, null, 2));
      
      await this.updateCollectionIndex(collection);
    } catch (error) {
      console.error(`Error saving collection ${collection.id}:`, error);
      throw error;
    }
  }

  // Category operations
  async loadCategory(id: string): Promise<ProductCategoryDefinition | null> {
    try {
      const filePath = `${this.basePath}/products/categories/${id}.json`;
      const response = await fetch(filePath);
      if (!response.ok) return null;
      
      const data = await response.json();
      return validateProductCategory(data);
    } catch (error) {
      console.error(`Error loading category ${id}:`, error);
      return null;
    }
  }

  async loadCategories(): Promise<ProductCategoryDefinition[]> {
    try {
      const categories: ProductCategoryDefinition[] = [];
      const indexPath = `${this.basePath}/products/categories/index.json`;
      const response = await fetch(indexPath);
      
      if (!response.ok) return [];
      
      const index = await response.json();
      
      for (const id of index.categories || []) {
        const category = await this.loadCategory(id);
        if (category) categories.push(category);
      }

      return categories;
    } catch (error) {
      console.error('Error loading categories:', error);
      return [];
    }
  }

  async saveCategory(category: ProductCategoryDefinition): Promise<void> {
    try {
      const validatedCategory = validateProductCategory(category);
      
      const filePath = `${this.basePath}/products/categories/${category.id}.json`;
      await this.writeFile(filePath, JSON.stringify(validatedCategory, null, 2));
      
      await this.updateCategoryIndex(category);
    } catch (error) {
      console.error(`Error saving category ${category.id}:`, error);
      throw error;
    }
  }

  // Validation
  validateProductData(data: unknown): { valid: boolean; errors?: string[] } {
    const result = validateProductSafe(data);
    
    if (result.success) {
      return { valid: true };
    } else {
      const errors = result.error.issues.map((issue: any) => 
        `${issue.path.join('.')}: ${issue.message}`
      );
      return { valid: false, errors };
    }
  }

  // Private helper methods
  private async writeFile(filePath: string, content: string): Promise<void> {
    // In a real implementation, this would write to the file system
    // For browser environments, this might save to localStorage or IndexedDB
    console.log(`Writing to ${filePath}:`, content);
  }

  private async deleteFile(filePath: string): Promise<void> {
    // In a real implementation, this would delete from the file system
    console.log(`Deleting ${filePath}`);
  }

  private async updateProductIndex(product: Product): Promise<void> {
    // Update the product index to include this product
    console.log(`Updating product index for ${product.id}`);
  }

  private async removeFromProductIndex(productId: string): Promise<void> {
    // Remove product from index
    console.log(`Removing ${productId} from product index`);
  }

  private async updateCollectionIndex(collection: ProductCollection): Promise<void> {
    // Update the collection index
    console.log(`Updating collection index for ${collection.id}`);
  }

  private async updateCategoryIndex(category: ProductCategoryDefinition): Promise<void> {
    // Update the category index
    console.log(`Updating category index for ${category.id}`);
  }
}

// Utility functions for content management
class ContentUtils {
  /**
   * Generate a unique product ID from the product name
   */
  static generateProductId(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  }

  /**
   * Generate initial metadata for a new product
   */
  static generateMetadata(version: string = '1.0.0'): { created_at: string; version: string; status: 'draft' } {
    return {
      created_at: new Date().toISOString(),
      version,
      status: 'draft' as const,
    };
  }

  /**
   * Create a product template with all required sections
   */
  static createProductTemplate(name: string, category: Product['basic_info']['category']): Partial<Product> {
    const id = this.generateProductId(name);
    
    return {
      id,
      basic_info: {
        name,
        description: '',
        category,
        subcategory: '',
      },
      visual_content: {
        primary_image: {
          url: '',
          alt: '',
        },
      },
      product_details: {
        dimensions: {},
        weight: {},
      },
      materials_composition: {
        primary_material: {
          name: '',
          percentage: 100,
        },
      },
      sustainability_metrics: {},
      size_specifications: {},
      care_instructions: {
        washing: {},
        drying: {},
      },
      manufacturing_info: {},
      pricing_availability: {
        base_price: 0,
        currency: 'USD' as const,
      },
      quality_certifications: {},
      social_impact: {},
      metadata: this.generateMetadata(),
    };
  }

  /**
   * Validate that all required sections are present
   */
  static validateCompleteness(product: Product): { complete: boolean; missingSections: string[] } {
    const requiredSections = [
      'basic_info',
      'visual_content',
      'product_details',
      'materials_composition',
      'sustainability_metrics',
      'size_specifications',
      'care_instructions',
      'manufacturing_info',
      'pricing_availability',
      'quality_certifications',
      'social_impact',
      'metadata'
    ];

    const missingSections = requiredSections.filter(section => 
      !product[section as keyof Product] || 
      Object.keys(product[section as keyof Product] as object).length === 0
    );

    return {
      complete: missingSections.length === 0,
      missingSections,
    };
  }

  /**
   * Calculate a completeness score for a product (0-100)
   */
  static calculateCompletenessScore(product: Product): number {
    const validation = this.validateCompleteness(product);
    const totalSections = 12; // 13 sections minus metadata which is always present
    const completeSections = totalSections - validation.missingSections.length;
    
    return Math.round((completeSections / totalSections) * 100);
  }
}

// Search and filtering utilities
class ContentSearch {
  /**
   * Search products by text query
   */
  static searchProducts(products: Product[], query: string): Product[] {
    const normalizedQuery = query.toLowerCase();
    
    return products.filter(product => {
      const searchableText = [
        product.basic_info.name,
        product.basic_info.description,
        product.basic_info.short_description,
        product.basic_info.category,
        product.basic_info.subcategory,
        ...(product.basic_info.tags || []),
      ].join(' ').toLowerCase();
      
      return searchableText.includes(normalizedQuery);
    });
  }

  /**
   * Filter products by category
   */
  static filterByCategory(products: Product[], category: string): Product[] {
    return products.filter(product => 
      product.basic_info.category === category ||
      product.basic_info.subcategory === category
    );
  }

  /**
   * Filter products by price range
   */
  static filterByPriceRange(products: Product[], minPrice: number, maxPrice: number): Product[] {
    return products.filter(product => 
      product.pricing_availability.base_price >= minPrice &&
      product.pricing_availability.base_price <= maxPrice
    );
  }

  /**
   * Filter products by sustainability score
   */
  static filterBySustainabilityScore(products: Product[], minScore: number): Product[] {
    return products.filter(product => 
      (product.sustainability_metrics.eco_score || 0) >= minScore
    );
  }

  /**
   * Sort products by various criteria
   */
  static sortProducts(products: Product[], sortBy: 'name' | 'price' | 'date' | 'sustainability'): Product[] {
    return [...products].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.basic_info.name.localeCompare(b.basic_info.name);
        case 'price':
          return a.pricing_availability.base_price - b.pricing_availability.base_price;
        case 'date':
          return new Date(b.metadata.created_at).getTime() - new Date(a.metadata.created_at).getTime();
        case 'sustainability':
          return (b.sustainability_metrics.eco_score || 0) - (a.sustainability_metrics.eco_score || 0);
        default:
          return 0;
      }
    });
  }
}

// Export default content manager instance
export const contentManager = new FileSystemContentManager();

// Export utilities
export const contentUtils = new ContentUtils();
export const contentSearch = new ContentSearch();