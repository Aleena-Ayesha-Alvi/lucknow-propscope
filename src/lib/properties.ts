import raw from "@/data/properties.json";
import type { Paginated, Property, PropertyQuery, PropertyType, SortKey } from "./types";

export const properties: Property[] = raw as Property[];

const TYPES: PropertyType[] = ["Apartment", "Independent House", "Villa", "Plot"];
const SORTS: SortKey[] = ["price_asc", "price_desc", "ppsf_asc", "newest", "area_desc"];

export class QueryError extends Error {}

function num(v: string | null, name: string, min = 0, max = Number.MAX_SAFE_INTEGER): number | undefined {
  if (v === null || v === "") return undefined;
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) throw new QueryError(`Invalid value for "${name}"`);
  return n;
}

/** Parse and validate URL search params into a typed query. Throws QueryError on bad input. */
export function parseQuery(sp: URLSearchParams): PropertyQuery {
  const type = sp.get("type") || undefined;
  if (type && !TYPES.includes(type as PropertyType)) throw new QueryError(`Unknown type "${type}"`);
  const sort = (sp.get("sort") || "newest") as SortKey;
  if (!SORTS.includes(sort)) throw new QueryError(`Unknown sort "${sort}"`);
  const rera = sp.get("rera");
  const q: PropertyQuery = {
    q: sp.get("q")?.trim().slice(0, 80) || undefined,
    locality: sp.get("locality") || undefined,
    type: type as PropertyType | undefined,
    bhk: num(sp.get("bhk"), "bhk", 0, 10),
    minPrice: num(sp.get("minPrice"), "minPrice"),
    maxPrice: num(sp.get("maxPrice"), "maxPrice"),
    rera: rera === null || rera === "" ? undefined : rera === "true",
    sort,
    page: num(sp.get("page"), "page", 1, 10_000) ?? 1,
    pageSize: num(sp.get("pageSize"), "pageSize", 1, 50) ?? 12,
  };
  if (q.minPrice !== undefined && q.maxPrice !== undefined && q.minPrice > q.maxPrice)
    throw new QueryError("minPrice cannot be greater than maxPrice");
  return q;
}

const sorters: Record<SortKey, (a: Property, b: Property) => number> = {
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
  ppsf_asc: (a, b) => a.pricePerSqft - b.pricePerSqft,
  newest: (a, b) => a.listedDaysAgo - b.listedDaysAgo,
  area_desc: (a, b) => b.areaSqft - a.areaSqft,
};

export function searchProperties(query: PropertyQuery, list: Property[] = properties): Paginated<Property> {
  const needle = query.q?.toLowerCase();
  const filtered = list.filter((p) =>
    (!needle || p.title.toLowerCase().includes(needle) || p.locality.toLowerCase().includes(needle)) &&
    (!query.locality || p.locality === query.locality) &&
    (!query.type || p.type === query.type) &&
    (query.bhk === undefined || (query.bhk >= 5 ? p.bhk >= 5 : p.bhk === query.bhk)) &&
    (query.minPrice === undefined || p.price >= query.minPrice) &&
    (query.maxPrice === undefined || p.price <= query.maxPrice) &&
    (query.rera === undefined || p.reraRegistered === query.rera),
  );
  filtered.sort(sorters[query.sort]);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / query.pageSize));
  const start = (query.page - 1) * query.pageSize;
  return { data: filtered.slice(start, start + query.pageSize), page: query.page, pageSize: query.pageSize, total, totalPages };
}

export function getProperty(id: string): Property | undefined {
  return properties.find((p) => p.id === id);
}

export function similarProperties(p: Property, n = 3): Property[] {
  return properties
    .filter((o) => o.id !== p.id && o.locality === p.locality && o.type === p.type)
    .sort((a, b) => Math.abs(a.price - p.price) - Math.abs(b.price - p.price))
    .slice(0, n);
}

export const localities = [...new Set(properties.map((p) => p.locality))].sort();
