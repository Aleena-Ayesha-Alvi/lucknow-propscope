import type { Property } from "./types";
import { properties } from "./properties";

export interface LocalityStats {
  locality: string;
  zone: string;
  listings: number;
  medianPrice: number;
  medianPricePerSqft: number;
  minPricePerSqft: number;
  maxPricePerSqft: number;
  reraShare: number;
}

export function median(xs: number[]): number {
  if (xs.length === 0) return 0;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

export function localityStats(list: Property[] = properties): LocalityStats[] {
  const groups = new Map<string, Property[]>();
  for (const p of list) groups.set(p.locality, [...(groups.get(p.locality) ?? []), p]);
  return [...groups.entries()]
    .map(([locality, ps]) => {
      const ppsf = ps.map((p) => p.pricePerSqft);
      return {
        locality,
        zone: ps[0].zone,
        listings: ps.length,
        medianPrice: median(ps.map((p) => p.price)),
        medianPricePerSqft: median(ppsf),
        minPricePerSqft: Math.min(...ppsf),
        maxPricePerSqft: Math.max(...ppsf),
        reraShare: Math.round((ps.filter((p) => p.reraRegistered).length / ps.length) * 100),
      };
    })
    .sort((a, b) => b.medianPricePerSqft - a.medianPricePerSqft);
}

/** How a listing's price/sqft compares with its locality median, in percent. */
export function priceVsLocality(p: Property, list: Property[] = properties): number {
  const med = median(list.filter((o) => o.locality === p.locality).map((o) => o.pricePerSqft));
  return med ? Math.round(((p.pricePerSqft - med) / med) * 100) : 0;
}
