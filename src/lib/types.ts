export type PropertyType = "Apartment" | "Independent House" | "Villa" | "Plot";
export type Furnishing = "Unfurnished" | "Semi-furnished" | "Furnished";

export interface Property {
  id: string;
  title: string;
  locality: string;
  zone: string;
  type: PropertyType;
  bhk: number;
  areaSqft: number;
  price: number;
  pricePerSqft: number;
  furnishing: Furnishing;
  ageYears: number;
  amenities: string[];
  reraRegistered: boolean;
  listedDaysAgo: number;
}

export type SortKey = "price_asc" | "price_desc" | "ppsf_asc" | "newest" | "area_desc";

export interface PropertyQuery {
  q?: string;
  locality?: string;
  type?: PropertyType;
  bhk?: number;
  minPrice?: number;
  maxPrice?: number;
  rera?: boolean;
  sort: SortKey;
  page: number;
  pageSize: number;
}

export interface Paginated<T> {
  data: T[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}
