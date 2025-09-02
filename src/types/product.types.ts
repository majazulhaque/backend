export interface IProductPayload {
  subcategoryId: number;
  brandId?: number | null;
  name: string;
  sku?: string;
  salesPrice: number;
  mrpPrice: number;
  offerPercentage?: number | null;
  modelYear?: number | null;
  weight?: number | null;
  material?: string | null;
  thumbnailPath?: string | null; // local path
  description?: IProductDescriptionPayload; // goes to mongo
  variants?: Array<IVariantPayload>;
}

export interface IVariantPayload {
  size?: string | null;
  color?: string | null;
  barcode?: string | null;
  stockQuantity?: number;
  priceOverride?: number | null;
  imageUrl?: string | null;
  isActive?: boolean;
  reorderLevel?: number | null;
}

export interface IProductQuery {
  page?: number;
  limit?: number;
  q?: string; // search text
  brandId?: number;
  categoryId?: number;
  subcategoryId?: number;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: string; // e.g., salesPrice, createdAt
  sortDir?: "ASC" | "DESC";
}

export interface IProductDescriptionPayload {
  long_description?: string;
  features?: string[];
  technical_details?: Record<string, any>;
  care_instructions?: string;
  certifications?: string[];
  video_links?: string[];
  warranty_info?: string;
  extra_attributes?: Record<string, any>;
}
