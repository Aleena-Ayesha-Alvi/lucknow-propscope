import { describe, expect, it } from "vitest";
import { calculateEmi, validateEmi } from "@/lib/emi";
import { parseQuery, QueryError, searchProperties, properties } from "@/lib/properties";
import { median, localityStats } from "@/lib/stats";
import { validateEnquiry } from "@/lib/enquiries";

describe("EMI", () => {
  it("matches the standard formula", () => {
    const r = calculateEmi({ principal: 1_000_000, annualRatePct: 12, years: 1 });
    expect(r.emi).toBe(88849);
  });
  it("handles a zero interest rate", () => {
    expect(calculateEmi({ principal: 120_000, annualRatePct: 0, years: 1 }).emi).toBe(10000);
  });
  it("rejects bad input", () => {
    expect(validateEmi({ principal: -5, annualRatePct: 8, years: 20 })).toMatch(/principal/);
    expect(validateEmi({ principal: 5e6, annualRatePct: 8, years: 2.5 })).toMatch(/years/);
  });
});

describe("property search", () => {
  it("filters by locality and bhk", () => {
    const res = searchProperties(parseQuery(new URLSearchParams("locality=Gomti Nagar&bhk=2&pageSize=50")));
    expect(res.data.every((p) => p.locality === "Gomti Nagar" && p.bhk === 2)).toBe(true);
  });
  it("sorts by price ascending and paginates", () => {
    const res = searchProperties(parseQuery(new URLSearchParams("sort=price_asc&pageSize=10")));
    expect(res.data).toHaveLength(10);
    expect(res.total).toBe(properties.length);
    for (let i = 1; i < res.data.length; i++) expect(res.data[i].price).toBeGreaterThanOrEqual(res.data[i - 1].price);
  });
  it("respects a price range", () => {
    const res = searchProperties(parseQuery(new URLSearchParams("minPrice=4000000&maxPrice=8000000&pageSize=50")));
    expect(res.data.every((p) => p.price >= 4e6 && p.price <= 8e6)).toBe(true);
  });
  it("rejects invalid params", () => {
    expect(() => parseQuery(new URLSearchParams("type=Castle"))).toThrow(QueryError);
    expect(() => parseQuery(new URLSearchParams("minPrice=9&maxPrice=1"))).toThrow(QueryError);
    expect(() => parseQuery(new URLSearchParams("pageSize=500"))).toThrow(QueryError);
  });
});

describe("stats", () => {
  it("computes medians", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(3);
  });
  it("covers every listing once", () => {
    expect(localityStats().reduce((s, l) => s + l.listings, 0)).toBe(properties.length);
  });
});

describe("enquiry validation", () => {
  it("accepts a valid enquiry", () => {
    expect(validateEnquiry({ propertyId: "LKO-0001", name: "Asha", phone: "98765 43210" }).ok).toBe(true);
  });
  it("rejects a bad phone and unknown property", () => {
    const r = validateEnquiry({ propertyId: "NOPE", name: "A", phone: "12345" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.errors).toHaveLength(3);
  });
});
