# Quick Start Guide

## Getting Started with Content Management

This guide will help you quickly add and update content in the Humanly/Woven with Love Content Management System.

## Adding a New Product (5-Minute Guide)

### 1. Create Product Data File

Copy one of the existing products from `/data/products/items/` as a template:

```bash
# Copy an existing product as a template
cp data/products/items/organic-cotton-saree-indigo.json data/products/items/your-new-product.json
```

### 2. Update Product Information

Edit the new file with your product details:

```json
{
  "basic_info": {
    "name": "Your Product Name",
    "short_description": "Brief description for listings",
    "description": "Detailed product description...",
    "category": "clothing",
    "subcategory": "sarees",
    "tags": ["organic", "handwoven", "traditional"],
    "sku": "HWL-2024-001"
  },
  // ... continue with all 13 sections
}
```

### 3. Add Product Images

1. Create folder: `/public/images/products/your-product-id/`
2. Add images:
   - `primary.jpg` (main product image)
   - `gallery-1.jpg`, `gallery-2.jpg`, etc.
   - `thumbnail.jpg` (for listings)

### 4. Update Product Index

Add your product to `/data/products/index.json`:

```json
{
  "products": [
    "organic-cotton-saree-indigo",
    "hemp-canvas-messenger-bag",
    "your-new-product"
  ],
  "categories": {
    "clothing": ["organic-cotton-saree-indigo", "your-new-product"]
  }
}
```

### 5. Validate Your Product

```typescript
import { validateProduct } from './data/schema/validation';

// Test your product data
try {
  const product = validateProduct(yourProductData);
  console.log('✅ Product is valid!');
} catch (error) {
  console.error('❌ Validation failed:', error);
}
```

## Content Management Cheat Sheet

### Required Fields (Must Have)

```json
{
  "basic_info": {
    "name": "Required",
    "description": "Required",
    "category": "Required",
    "sku": "Required"
  },
  "visual_content": {
    "primary_image": {
      "url": "Required",
      "alt": "Required"
    }
  },
  "product_details": {
    "dimensions": "Required"
  },
  "materials_composition": {
    "primary_material": "Required"
  },
  "pricing_availability": {
    "base_price": "Required",
    "currency": "Required"
  },
  "metadata": {
    "status": "Required",
    "version": "Required"
  }
}
```

### Product Categories

- `clothing` - Sarees, kurtas, shirts, dresses
- `accessories` - Jewelry, scarves, belts
- `home-textiles` - Curtains, bedding, table linens
- `bags` - Handbags, totes, messenger bags
- `footwear` - Shoes, sandals, slippers

### Product Status Values

- `draft` - Work in progress
- `published` - Live on website
- `archived` - No longer active
- `out-of-stock` - Temporarily unavailable

## Common Tasks

### Update Product Price

```json
{
  "pricing_availability": {
    "base_price": 195,
    "currency": "USD",
    "pricing_tiers": [
      { "quantity": 5, "price": 185 },
      { "quantity": 10, "price": 175 }
    ]
  }
}
```

### Add New Images

```json
{
  "visual_content": {
    "primary_image": {
      "url": "/images/products/product-id/primary.jpg",
      "alt": "Product name front view"
    },
    "gallery_images": [
      {
        "url": "/images/products/product-id/gallery-1.jpg",
        "alt": "Product detail view",
        "caption": "Intricate handwoven pattern detail"
      }
    ]
  }
}
```

### Update Sustainability Metrics

```json
{
  "sustainability_metrics": {
    "eco_score": 95,
    "carbon_footprint": {
      "production": { "value": 2.5, "unit": "kg CO2" },
      "transport": { "value": 0.8, "unit": "kg CO2" }
    },
    "certifications": [
      {
        "name": "GOTS Certified",
        "issuer": "Global Organic Textile Standard",
        "valid_until": "2025-12-31"
      }
    ]
  }
}
```

### Add Care Instructions

```json
{
  "care_instructions": {
    "washing": {
      "temperature": "30°C",
      "method": "Hand wash recommended",
      "detergent": "Mild, eco-friendly detergent"
    },
    "drying": {
      "method": "Air dry in shade",
      "avoid": "Direct sunlight"
    },
    "storage": {
      "method": "Fold neatly or hang",
      "conditions": "Cool, dry place"
    }
  }
}
```

## Validation Checklist

Before publishing a product, ensure:

- [ ] All required fields are filled
- [ ] Images exist and are accessible
- [ ] Price is in correct format
- [ ] Category exists in system
- [ ] SKU is unique
- [ ] Care instructions are complete
- [ ] Sustainability metrics are accurate
- [ ] Product validates without errors

## File Naming Conventions

### Product IDs
- Use kebab-case: `organic-cotton-saree-indigo`
- Include material: `hemp-canvas-messenger-bag`
- Include key features: `handwoven-wool-blanket-natural`

### Image Files
- Primary: `primary.jpg`
- Gallery: `gallery-1.jpg`, `gallery-2.jpg`
- Thumbnails: `thumbnail.jpg`
- Details: `detail-pattern.jpg`, `detail-texture.jpg`

### Collection IDs
- Use year and theme: `artisan-collection-2024`
- Include season: `spring-summer-2024`
- Special collections: `limited-edition-diwali-2024`

## Emergency Fixes

### Product Not Showing
1. Check if product ID is in `/data/products/index.json`
2. Verify JSON syntax is valid
3. Ensure all required fields are present
4. Check image paths exist

### Validation Errors
1. Run validation function to see specific errors
2. Check data types match schema
3. Verify required fields are not empty
4. Ensure arrays and objects are properly formatted

### Image Issues
1. Verify image files exist in `/public/images/products/`
2. Check image URLs start with `/images/`
3. Ensure alt text is provided for all images
4. Verify image formats are supported (jpg, png, webp)

## Tips for Content Creators

1. **Start Simple**: Begin with required fields, add optional details later
2. **Use Templates**: Copy existing products as starting points
3. **Validate Early**: Check validation after each section
4. **Optimize Images**: Compress images for faster loading
5. **Write for Users**: Focus on helpful, accurate descriptions
6. **Stay Consistent**: Use similar language and formatting
7. **Update Regularly**: Keep product information current
8. **Monitor Performance**: Track which products perform best

## Getting Help

For questions or issues:
1. Check the main documentation: `CONTENT_MANAGEMENT_GUIDE.md`
2. Review existing product examples
3. Use validation tools to identify issues
4. Contact the development team for technical problems

Happy content managing! 🌱