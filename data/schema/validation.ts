import { z } from 'zod';

// Zod schemas for runtime validation of the 13-section product template

// Basic validation patterns
const urlPattern = z.string().url();
const datePattern = z.string().datetime();
const colorHexPattern = z.string().regex(/^#[0-9A-Fa-f]{6}$/);
const versionPattern = z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/);
const kebabCasePattern = z.string().regex(/^[a-z0-9-]+$/);

// Section 1: Basic Information
export const BasicInfoSchema = z.object({
  name: z.string().min(1).max(100),
  short_description: z.string().max(200).optional(),
  description: z.string().min(10),
  category: z.enum(['clothing', 'accessories', 'home-textiles', 'bags', 'footwear']),
  subcategory: z.string(),
  tags: z.array(z.string()).optional(),
  sku: z.string().optional(),
});

// Section 2: Visual Content
export const ImageContentSchema = z.object({
  url: urlPattern,
  alt: z.string(),
  caption: z.string().optional(),
});

export const GalleryImageSchema = ImageContentSchema.extend({
  type: z.enum(['detail', 'lifestyle', 'back', 'side', 'texture']).optional(),
});

export const VideoContentSchema = z.object({
  url: urlPattern.optional(),
  thumbnail: urlPattern.optional(),
  title: z.string().optional(),
  duration: z.number().int().positive().optional(),
  type: z.enum(['product-demo', 'behind-scenes', 'styling', 'care-guide']).optional(),
});

export const VisualContentSchema = z.object({
  primary_image: ImageContentSchema,
  gallery_images: z.array(GalleryImageSchema).optional(),
  videos: z.array(VideoContentSchema).optional(),
  "360_view": z.object({
    enabled: z.boolean(),
    images: z.array(urlPattern).optional(),
  }).optional(),
});

// Section 3: Product Details
export const DimensionsSchema = z.object({
  length: z.number().positive().optional(),
  width: z.number().positive().optional(),
  height: z.number().positive().optional(),
  unit: z.enum(['cm', 'inch']).optional(),
});

export const WeightSchema = z.object({
  value: z.number().positive().optional(),
  unit: z.enum(['kg', 'g', 'lb', 'oz']).optional(),
});

export const ColorSchema = z.object({
  name: z.string().optional(),
  hex_code: colorHexPattern.optional(),
  pantone_code: z.string().optional(),
  available: z.boolean().optional(),
});

export const ProductDetailsSchema = z.object({
  dimensions: DimensionsSchema,
  weight: WeightSchema,
  colors: z.array(ColorSchema).optional(),
  patterns: z.array(z.string()).optional(),
  style_features: z.array(z.string()).optional(),
});

// Section 4: Materials Composition
export const MaterialSchema = z.object({
  name: z.string(),
  percentage: z.number().min(0).max(100),
  origin: z.string().optional(),
  certification: z.string().optional(),
});

export const SecondaryMaterialSchema = MaterialSchema.extend({
  purpose: z.string().optional(),
});

export const FabricPropertiesSchema = z.object({
  breathability: z.enum(['low', 'medium', 'high']).optional(),
  stretch: z.enum(['none', 'slight', 'moderate', 'high']).optional(),
  durability: z.enum(['low', 'medium', 'high']).optional(),
  water_resistance: z.boolean().optional(),
  texture: z.string().optional(),
});

export const YarnDetailsSchema = z.object({
  count: z.string().optional(),
  twist: z.string().optional(),
  construction: z.string().optional(),
});

export const MaterialsCompositionSchema = z.object({
  primary_material: MaterialSchema,
  secondary_materials: z.array(SecondaryMaterialSchema).optional(),
  fabric_properties: FabricPropertiesSchema.optional(),
  yarn_details: YarnDetailsSchema.optional(),
});

// Section 5: Sustainability Metrics
export const CarbonFootprintSchema = z.object({
  total_kg_co2: z.number().nonnegative().optional(),
  breakdown: z.object({
    material_production: z.number().nonnegative().optional(),
    manufacturing: z.number().nonnegative().optional(),
    transportation: z.number().nonnegative().optional(),
  }).optional(),
});

export const WaterUsageSchema = z.object({
  total_liters: z.number().nonnegative().optional(),
  water_recycled_percentage: z.number().min(0).max(100).optional(),
});

export const WasteReductionSchema = z.object({
  zero_waste_production: z.boolean().optional(),
  recycled_content_percentage: z.number().min(0).max(100).optional(),
  recyclable_percentage: z.number().min(0).max(100).optional(),
});

export const CertificationSchema = z.object({
  name: z.string().optional(),
  issuer: z.string().optional(),
  certificate_url: urlPattern.optional(),
  expiry_date: z.string().date().optional(),
});

export const SustainabilityMetricsSchema = z.object({
  eco_score: z.number().min(0).max(100).optional(),
  carbon_footprint: CarbonFootprintSchema.optional(),
  water_usage: WaterUsageSchema.optional(),
  waste_reduction: WasteReductionSchema.optional(),
  certifications: z.array(CertificationSchema).optional(),
});

// Section 6: Size Specifications
export const SizeMeasurementsSchema = z.object({
  chest: z.number().positive().optional(),
  waist: z.number().positive().optional(),
  length: z.number().positive().optional(),
  sleeve: z.number().positive().optional(),
  unit: z.enum(['cm', 'inch']).optional(),
});

export const SizeOptionSchema = z.object({
  size: z.string(),
  measurements: SizeMeasurementsSchema,
  fit_description: z.string().optional(),
  stock_quantity: z.number().int().nonnegative().optional(),
});

export const FitGuideSchema = z.object({
  fit_type: z.enum(['slim', 'regular', 'relaxed', 'oversized']).optional(),
  model_stats: z.object({
    height: z.string().optional(),
    chest: z.string().optional(),
    waist: z.string().optional(),
    wearing_size: z.string().optional(),
  }).optional(),
});

export const SizeSpecificationsSchema = z.object({
  available_sizes: z.array(SizeOptionSchema).optional(),
  size_chart_image: urlPattern.optional(),
  fit_guide: FitGuideSchema.optional(),
});

// Section 7: Care Instructions
export const WashingInstructionsSchema = z.object({
  temperature: z.string().optional(),
  cycle: z.enum(['gentle', 'normal', 'delicate', 'hand-wash']).optional(),
  detergent_type: z.string().optional(),
  special_instructions: z.string().optional(),
});

export const DryingInstructionsSchema = z.object({
  method: z.enum(['air-dry', 'tumble-dry-low', 'tumble-dry-medium', 'do-not-tumble-dry']).optional(),
  special_instructions: z.string().optional(),
});

export const IroningInstructionsSchema = z.object({
  temperature: z.enum(['low', 'medium', 'high', 'do-not-iron']).optional(),
  steam: z.boolean().optional(),
  special_instructions: z.string().optional(),
});

export const DryCleaningInstructionsSchema = z.object({
  recommended: z.boolean().optional(),
  solvent_type: z.string().optional(),
  special_instructions: z.string().optional(),
});

export const StorageInstructionsSchema = z.object({
  method: z.enum(['hanging', 'folding', 'flat']).optional(),
  climate_requirements: z.string().optional(),
  special_instructions: z.string().optional(),
});

export const CareSymbolSchema = z.object({
  symbol: z.string().optional(),
  meaning: z.string().optional(),
});

export const CareInstructionsSchema = z.object({
  washing: WashingInstructionsSchema,
  drying: DryingInstructionsSchema,
  ironing: IroningInstructionsSchema.optional(),
  dry_cleaning: DryCleaningInstructionsSchema.optional(),
  storage: StorageInstructionsSchema.optional(),
  care_symbols: z.array(CareSymbolSchema).optional(),
});

// Section 8: Manufacturing Info
export const ManufacturerSchema = z.object({
  name: z.string().optional(),
  location: z.string().optional(),
  certifications: z.array(z.string()).optional(),
  contact_info: z.string().optional(),
});

export const ProductionDetailsSchema = z.object({
  technique: z.string().optional(),
  machinery_used: z.array(z.string()).optional(),
  production_time: z.string().optional(),
  batch_size: z.number().int().positive().optional(),
});

export const ArtisanStorySchema = z.object({
  artisan_name: z.string().optional(),
  experience_years: z.number().int().nonnegative().optional(),
  specialty: z.string().optional(),
  story: z.string().optional(),
  photo: urlPattern.optional(),
});

export const QualityControlSchema = z.object({
  inspection_points: z.array(z.string()).optional(),
  quality_standards: z.array(z.string()).optional(),
  defect_rate: z.number().min(0).max(100).optional(),
});

export const ManufacturingInfoSchema = z.object({
  manufacturer: ManufacturerSchema.optional(),
  production_details: ProductionDetailsSchema.optional(),
  artisan_story: ArtisanStorySchema.optional(),
  quality_control: QualityControlSchema.optional(),
});

// Section 9: Pricing & Availability
export const PricingTierSchema = z.object({
  quantity_min: z.number().int().positive().optional(),
  quantity_max: z.number().int().positive().optional(),
  price: z.number().positive().optional(),
  discount_percentage: z.number().min(0).max(100).optional(),
});

export const AvailabilitySchema = z.object({
  in_stock: z.boolean().optional(),
  stock_level: z.enum(['high', 'medium', 'low', 'out-of-stock']).optional(),
  estimated_restock: z.string().date().optional(),
  pre_order: z.boolean().optional(),
  made_to_order: z.boolean().optional(),
  lead_time_days: z.number().int().nonnegative().optional(),
});

export const ShippingInfoSchema = z.object({
  weight_kg: z.number().positive().optional(),
  dimensions_cm: z.object({
    length: z.number().positive().optional(),
    width: z.number().positive().optional(),
    height: z.number().positive().optional(),
  }).optional(),
  shipping_class: z.string().optional(),
  fragile: z.boolean().optional(),
});

export const PricingAvailabilitySchema = z.object({
  base_price: z.number().positive(),
  currency: z.enum(['USD', 'EUR', 'GBP', 'INR']),
  pricing_tiers: z.array(PricingTierSchema).optional(),
  availability: AvailabilitySchema.optional(),
  shipping: ShippingInfoSchema.optional(),
});

// Section 10: Quality Certifications
export const TextileStandardSchema = z.object({
  standard: z.string().optional(),
  certified_by: z.string().optional(),
  certificate_number: z.string().optional(),
  valid_until: z.string().date().optional(),
  certificate_url: urlPattern.optional(),
});

export const SafetyCertificationSchema = z.object({
  certification: z.string().optional(),
  standard: z.string().optional(),
  test_results: urlPattern.optional(),
});

export const QualityAwardSchema = z.object({
  award_name: z.string().optional(),
  issuing_body: z.string().optional(),
  year: z.number().int().min(1900).max(new Date().getFullYear()).optional(),
  description: z.string().optional(),
});

export const QualityCertificationsSchema = z.object({
  textile_standards: z.array(TextileStandardSchema).optional(),
  safety_certifications: z.array(SafetyCertificationSchema).optional(),
  quality_awards: z.array(QualityAwardSchema).optional(),
});

// Section 11: Social Impact
export const FairTradeSchema = z.object({
  certified: z.boolean().optional(),
  certification_body: z.string().optional(),
  premium_paid: z.number().nonnegative().optional(),
  community_projects: z.array(z.string()).optional(),
});

export const WorkerWelfareSchema = z.object({
  fair_wages: z.boolean().optional(),
  safe_working_conditions: z.boolean().optional(),
  training_programs: z.array(z.string()).optional(),
  benefits_provided: z.array(z.string()).optional(),
});

export const CommunityImpactSchema = z.object({
  local_employment: z.number().int().nonnegative().optional(),
  skill_development: z.array(z.string()).optional(),
  community_investments: z.array(z.string()).optional(),
  cultural_preservation: z.string().optional(),
});

export const SupplyChainTransparencySchema = z.object({
  traceability_score: z.number().min(0).max(100).optional(),
  supplier_audits: z.boolean().optional(),
  public_supplier_list: z.boolean().optional(),
});

export const SocialImpactSchema = z.object({
  fair_trade: FairTradeSchema.optional(),
  worker_welfare: WorkerWelfareSchema.optional(),
  community_impact: CommunityImpactSchema.optional(),
  supply_chain_transparency: SupplyChainTransparencySchema.optional(),
});

// Section 12: Metadata
export const SEOMetadataSchema = z.object({
  meta_title: z.string().max(60).optional(),
  meta_description: z.string().max(160).optional(),
  keywords: z.array(z.string()).optional(),
  canonical_url: urlPattern.optional(),
});

export const AnalyticsConfigSchema = z.object({
  track_inventory: z.boolean().optional(),
  track_performance: z.boolean().optional(),
  custom_events: z.array(z.string()).optional(),
});

export const LocalizationConfigSchema = z.object({
  default_language: z.string().optional(),
  available_languages: z.array(z.string()).optional(),
  translations: z.record(z.any()).optional(),
});

export const MetadataSchema = z.object({
  created_at: datePattern,
  updated_at: datePattern.optional(),
  version: versionPattern,
  status: z.enum(['draft', 'review', 'published', 'archived']).optional(),
  seo: SEOMetadataSchema.optional(),
  analytics: AnalyticsConfigSchema.optional(),
  localization: LocalizationConfigSchema.optional(),
});

// Main Product Schema - 13 Sections Combined
export const ProductSchema = z.object({
  id: kebabCasePattern,
  basic_info: BasicInfoSchema,
  visual_content: VisualContentSchema,
  product_details: ProductDetailsSchema,
  materials_composition: MaterialsCompositionSchema,
  sustainability_metrics: SustainabilityMetricsSchema,
  size_specifications: SizeSpecificationsSchema,
  care_instructions: CareInstructionsSchema,
  manufacturing_info: ManufacturingInfoSchema,
  pricing_availability: PricingAvailabilitySchema,
  quality_certifications: QualityCertificationsSchema,
  social_impact: SocialImpactSchema,
  metadata: MetadataSchema,
});

// Collection and Category schemas
export const ProductCollectionSchema = z.object({
  id: kebabCasePattern,
  name: z.string(),
  description: z.string(),
  products: z.array(z.string()),
  featured_image: ImageContentSchema.optional(),
  season: z.string().optional(),
  theme: z.string().optional(),
  created_at: datePattern,
  updated_at: datePattern.optional(),
});

export const ProductCategoryDefinitionSchema = z.object({
  id: kebabCasePattern,
  name: z.string(),
  description: z.string(),
  subcategories: z.array(z.string()),
  default_attributes: ProductSchema.partial().optional(),
});

// Export the main schema for external use
export default ProductSchema;

// Type exports for TypeScript integration
export type ProductSchemaType = z.infer<typeof ProductSchema>;
export type ProductCollectionSchemaType = z.infer<typeof ProductCollectionSchema>;
export type ProductCategoryDefinitionSchemaType = z.infer<typeof ProductCategoryDefinitionSchema>;

// Validation helper functions
export const validateProduct = (data: unknown): ProductSchemaType => {
  return ProductSchema.parse(data);
};

export const validateProductSafe = (data: unknown): { success: true; data: ProductSchemaType } | { success: false; error: z.ZodError } => {
  const result = ProductSchema.safeParse(data);
  return result;
};

export const validateProductCollection = (data: unknown): ProductCollectionSchemaType => {
  return ProductCollectionSchema.parse(data);
};

export const validateProductCategory = (data: unknown): ProductCategoryDefinitionSchemaType => {
  return ProductCategoryDefinitionSchema.parse(data);
};