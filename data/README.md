# Data Directory Structure

This directory contains all content management data for the Humanly/Woven with Love website.

## Directory Structure

```
data/
├── README.md                 # This documentation file
├── config/                   # Configuration files
│   ├── site.json            # Global site configuration
│   ├── navigation.json      # Navigation structure
│   └── content-types.json   # Content type definitions
├── schema/                   # Data validation schemas
│   ├── product.schema.json  # Product data structure
│   ├── content.schema.json  # General content structure
│   └── validation.ts        # TypeScript validation utilities
├── products/                 # Product catalog data
│   ├── categories/          # Product category definitions
│   ├── collections/         # Product collections
│   └── items/              # Individual product items
├── content/                  # General website content
│   ├── pages/               # Static page content
│   ├── blog/                # Blog posts
│   ├── testimonials/        # Customer testimonials
│   └── company/             # Company information
└── media/                    # Media asset references
    ├── images/              # Image metadata and references
    ├── videos/              # Video metadata and references
    └── documents/           # Document metadata and references
```

## Version Control

This structure is designed to be version-controlled with Git, enabling:
- Change tracking for all content updates
- Rollback capabilities
- Collaboration workflows
- Automated deployment integration

## Scalability Features

- **Modular Structure**: Each content type has its own directory
- **Standardized Schema**: All content follows defined schemas
- **Localization Ready**: Structure supports multiple languages
- **Media Management**: Centralized asset organization
- **Type Safety**: TypeScript interfaces ensure data consistency