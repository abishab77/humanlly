// TypeScript interfaces for the 13-section product template
// Generated from product.schema.json

export interface Product {
  id: string;
  basic_info: BasicInfo;
  visual_content: VisualContent;
  product_details: ProductDetails;
  materials_composition: MaterialsComposition;
  sustainability_metrics: SustainabilityMetrics;
  size_specifications: SizeSpecifications;
  care_instructions: CareInstructions;
  manufacturing_info: ManufacturingInfo;
  pricing_availability: PricingAvailability;
  quality_certifications: QualityCertifications;
  social_impact: SocialImpact;
  metadata: Metadata;
}

// Section 1: Basic Information
export interface BasicInfo {
  name: string;
  short_description?: string;
  description: string;
  category: 'clothing' | 'accessories' | 'home-textiles' | 'bags' | 'footwear';
  subcategory: string;
  tags?: string[];
  sku?: string;
}

// Section 2: Visual Content
export interface VisualContent {
  primary_image: ImageContent;
  gallery_images?: GalleryImage[];
  videos?: VideoContent[];
  "360_view"?: {
    enabled: boolean;
    images?: string[];
  };
}

export interface ImageContent {
  url: string;
  alt: string;
  caption?: string;
}

export interface GalleryImage extends ImageContent {
  type?: 'detail' | 'lifestyle' | 'back' | 'side' | 'texture';
}

export interface VideoContent {
  url?: string;
  thumbnail?: string;
  title?: string;
  duration?: number;
  type?: 'product-demo' | 'behind-scenes' | 'styling' | 'care-guide';
}

// Section 3: Product Details
export interface ProductDetails {
  dimensions: Dimensions;
  weight: Weight;
  colors?: Color[];
  patterns?: string[];
  style_features?: string[];
}

export interface Dimensions {
  length?: number;
  width?: number;
  height?: number;
  unit?: 'cm' | 'inch';
}

export interface Weight {
  value?: number;
  unit?: 'kg' | 'g' | 'lb' | 'oz';
}

export interface Color {
  name?: string;
  hex_code?: string;
  pantone_code?: string;
  available?: boolean;
}

// Section 4: Materials Composition
export interface MaterialsComposition {
  primary_material: Material;
  secondary_materials?: SecondaryMaterial[];
  fabric_properties?: FabricProperties;
  yarn_details?: YarnDetails;
}

export interface Material {
  name: string;
  percentage: number;
  origin?: string;
  certification?: string;
}

export interface SecondaryMaterial extends Material {
  purpose?: string;
}

export interface FabricProperties {
  breathability?: 'low' | 'medium' | 'high';
  stretch?: 'none' | 'slight' | 'moderate' | 'high';
  durability?: 'low' | 'medium' | 'high';
  water_resistance?: boolean;
  texture?: string;
}

export interface YarnDetails {
  count?: string;
  twist?: string;
  construction?: string;
}

// Section 5: Sustainability Metrics
export interface SustainabilityMetrics {
  eco_score?: number;
  carbon_footprint?: CarbonFootprint;
  water_usage?: WaterUsage;
  waste_reduction?: WasteReduction;
  certifications?: Certification[];
}

export interface CarbonFootprint {
  total_kg_co2?: number;
  breakdown?: {
    material_production?: number;
    manufacturing?: number;
    transportation?: number;
  };
}

export interface WaterUsage {
  total_liters?: number;
  water_recycled_percentage?: number;
}

export interface WasteReduction {
  zero_waste_production?: boolean;
  recycled_content_percentage?: number;
  recyclable_percentage?: number;
}

export interface Certification {
  name?: string;
  issuer?: string;
  certificate_url?: string;
  expiry_date?: string;
}

// Section 6: Size Specifications
export interface SizeSpecifications {
  available_sizes?: SizeOption[];
  size_chart_image?: string;
  fit_guide?: FitGuide;
}

export interface SizeOption {
  size: string;
  measurements: SizeMeasurements;
  fit_description?: string;
  stock_quantity?: number;
}

export interface SizeMeasurements {
  chest?: number;
  waist?: number;
  length?: number;
  sleeve?: number;
  unit?: 'cm' | 'inch';
}

export interface FitGuide {
  fit_type?: 'slim' | 'regular' | 'relaxed' | 'oversized';
  model_stats?: {
    height?: string;
    chest?: string;
    waist?: string;
    wearing_size?: string;
  };
}

// Section 7: Care Instructions
export interface CareInstructions {
  washing: WashingInstructions;
  drying: DryingInstructions;
  ironing?: IroningInstructions;
  dry_cleaning?: DryCleaningInstructions;
  storage?: StorageInstructions;
  care_symbols?: CareSymbol[];
}

export interface WashingInstructions {
  temperature?: string;
  cycle?: 'gentle' | 'normal' | 'delicate' | 'hand-wash';
  detergent_type?: string;
  special_instructions?: string;
}

export interface DryingInstructions {
  method?: 'air-dry' | 'tumble-dry-low' | 'tumble-dry-medium' | 'do-not-tumble-dry';
  special_instructions?: string;
}

export interface IroningInstructions {
  temperature?: 'low' | 'medium' | 'high' | 'do-not-iron';
  steam?: boolean;
  special_instructions?: string;
}

export interface DryCleaningInstructions {
  recommended?: boolean;
  solvent_type?: string;
  special_instructions?: string;
}

export interface StorageInstructions {
  method?: 'hanging' | 'folding' | 'flat';
  climate_requirements?: string;
  special_instructions?: string;
}

export interface CareSymbol {
  symbol?: string;
  meaning?: string;
}

// Section 8: Manufacturing Info
export interface ManufacturingInfo {
  manufacturer?: Manufacturer;
  production_details?: ProductionDetails;
  artisan_story?: ArtisanStory;
  quality_control?: QualityControl;
}

export interface Manufacturer {
  name?: string;
  location?: string;
  certifications?: string[];
  contact_info?: string;
}

export interface ProductionDetails {
  technique?: string;
  machinery_used?: string[];
  production_time?: string;
  batch_size?: number;
}

export interface ArtisanStory {
  artisan_name?: string;
  experience_years?: number;
  specialty?: string;
  story?: string;
  photo?: string;
}

export interface QualityControl {
  inspection_points?: string[];
  quality_standards?: string[];
  defect_rate?: number;
}

// Section 9: Pricing & Availability
export interface PricingAvailability {
  base_price: number;
  currency: 'USD' | 'EUR' | 'GBP' | 'INR';
  pricing_tiers?: PricingTier[];
  availability?: Availability;
  shipping?: ShippingInfo;
}

export interface PricingTier {
  quantity_min?: number;
  quantity_max?: number;
  price?: number;
  discount_percentage?: number;
}

export interface Availability {
  in_stock?: boolean;
  stock_level?: 'high' | 'medium' | 'low' | 'out-of-stock';
  estimated_restock?: string;
  pre_order?: boolean;
  made_to_order?: boolean;
  lead_time_days?: number;
}

export interface ShippingInfo {
  weight_kg?: number;
  dimensions_cm?: {
    length?: number;
    width?: number;
    height?: number;
  };
  shipping_class?: string;
  fragile?: boolean;
}

// Section 10: Quality Certifications
export interface QualityCertifications {
  textile_standards?: TextileStandard[];
  safety_certifications?: SafetyCertification[];
  quality_awards?: QualityAward[];
}

export interface TextileStandard {
  standard?: string;
  certified_by?: string;
  certificate_number?: string;
  valid_until?: string;
  certificate_url?: string;
}

export interface SafetyCertification {
  certification?: string;
  standard?: string;
  test_results?: string;
}

export interface QualityAward {
  award_name?: string;
  issuing_body?: string;
  year?: number;
  description?: string;
}

// Section 11: Social Impact
export interface SocialImpact {
  fair_trade?: FairTrade;
  worker_welfare?: WorkerWelfare;
  community_impact?: CommunityImpact;
  supply_chain_transparency?: SupplyChainTransparency;
}

export interface FairTrade {
  certified?: boolean;
  certification_body?: string;
  premium_paid?: number;
  community_projects?: string[];
}

export interface WorkerWelfare {
  fair_wages?: boolean;
  safe_working_conditions?: boolean;
  training_programs?: string[];
  benefits_provided?: string[];
}

export interface CommunityImpact {
  local_employment?: number;
  skill_development?: string[];
  community_investments?: string[];
  cultural_preservation?: string;
}

export interface SupplyChainTransparency {
  traceability_score?: number;
  supplier_audits?: boolean;
  public_supplier_list?: boolean;
}

// Section 12: Metadata
export interface Metadata {
  created_at: string;
  updated_at?: string;
  version: string;
  status?: 'draft' | 'review' | 'published' | 'archived';
  seo?: SEOMetadata;
  analytics?: AnalyticsConfig;
  localization?: LocalizationConfig;
}

export interface SEOMetadata {
  meta_title?: string;
  meta_description?: string;
  keywords?: string[];
  canonical_url?: string;
}

export interface AnalyticsConfig {
  track_inventory?: boolean;
  track_performance?: boolean;
  custom_events?: string[];
}

export interface LocalizationConfig {
  default_language?: string;
  available_languages?: string[];
  translations?: Record<string, any>;
}

// Utility types for content management
export type ProductStatus = 'draft' | 'review' | 'published' | 'archived';
export type ProductCategory = 'clothing' | 'accessories' | 'home-textiles' | 'bags' | 'footwear';

// Helper type for partial product updates
export type PartialProduct = Partial<Product> & {
  id: string;
};

// Collection types
export interface ProductCollection {
  id: string;
  name: string;
  description: string;
  products: string[]; // Array of product IDs
  featured_image?: ImageContent;
  season?: string;
  theme?: string;
  created_at: string;
  updated_at?: string;
}

// Category definition
export interface ProductCategoryDefinition {
  id: string;
  name: string;
  description: string;
  subcategories: string[];
  default_attributes?: Partial<Product>;
}