"use client";

import { useEffect, useState } from "react";
import PropertyCard from "./PropertyCard";
import type { Paginated, Property } from "@/lib/types";

const PRICE_BANDS = [
  { label: "Any budget", min: "", max: "" },
  { label: "Under ₹40 L", min: "", max: "4000000" },
  { label: "₹40 L – ₹80 L", min: "4000000", max: "8000000" },
  { label: "₹80 L – ₹1.5 Cr", min: "8000000", max: "15000000" },
  { label: "Above ₹1.5 Cr", min: "15000000", max: "" },
];

export default function SearchClient({ localities, medians }: { localities: string[]; medians: Record<string, number> }) {
  const [q, setQ] = useState("");
  const [locality, setLocality] = useState("");

  // Deep links from the insights page: /?locality=Gomti%20Nagar
  useEffect(() => {
    const l = new URLSearchParams(window.location.search).get("locality");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL on mount
    if (l && localities.includes(l)) setLocality(l);
  }, [localities]);
  const [type, setType] = useState("");
  const [bhk, setBhk] = useState("");
  const [band, setBand] = useState(0);
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [res, setRes] = useState<Paginated<Property> | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ sort, page: String(page), pageSize: "12" });
    if (q) params.set("q", q);
    if (locality) params.set("locality", locality);
    if (type) params.set("type", type);
    if (bhk) params.set("bhk", bhk);
    if (PRICE_BANDS[band].min) params.set("minPrice", PRICE_BANDS[band].min);
    if (PRICE_BANDS[band].max) params.set("maxPrice", PRICE_BANDS[band].max);
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const r = await fetch(`/api/properties?${params}`, { signal: ctrl.signal });
        const json = await r.json();
        if (!r.ok) throw new Error(json.error || "Request failed");
        setRes(json);
        setError("");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    }, 250); // debounce typing
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, locality, type, bhk, band, sort, page]);

  const reset = <T,>(setter: (v: T) => void) => (v: T) => { setter(v); setPage(1); };

  return (
    <>
      <div className="filters">
        <div className="search">
          <label htmlFor="q">Search</label>
          <input id="q" placeholder="e.g. Gomti Nagar, villa, park-facing" value={q} onChange={(e) => reset(setQ)(e.target.value)} />
        </div>
        <div>
          <label htmlFor="loc">Locality</label>
          <select id="loc" value={locality} onChange={(e) => reset(setLocality)(e.target.value)}>
            <option value="">All</option>
            {localities.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="type">Type</label>
          <select id="type" value={type} onChange={(e) => reset(setType)(e.target.value)}>
            <option value="">All</option>
            <option>Apartment</option><option>Independent House</option><option>Villa</option><option>Plot</option>
          </select>
        </div>
        <div>
          <label htmlFor="bhk">BHK</label>
          <select id="bhk" value={bhk} onChange={(e) => reset(setBhk)(e.target.value)}>
            <option value="">Any</option>
            {[1, 2, 3, 4].map((b) => <option key={b} value={b}>{b} BHK</option>)}
            <option value="5">5+ BHK</option>
          </select>
        </div>
        <div>
          <label htmlFor="budget">Budget</label>
          <select id="budget" value={band} onChange={(e) => reset(setBand)(Number(e.target.value))}>
            {PRICE_BANDS.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => reset(setSort)(e.target.value)}>
            <option value="newest">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="ppsf_asc">Best value (₹/sq ft)</option>
            <option value="area_desc">Largest area</option>
          </select>
        </div>
      </div>

      <div className="quick" role="group" aria-label="Popular localities">
        {["Gomti Nagar", "Hazratganj", "Indira Nagar", "Sushant Golf City", "Jankipuram"].map((l) => (
          <button key={l} type="button" aria-pressed={locality === l} onClick={() => reset(setLocality)(locality === l ? "" : l)}>{l}</button>
        ))}
      </div>

      <div className="meta-row">
        <span>{res ? <><b>{res.total}</b> homes match</> : "Loading listings"}</span>
      </div>
      {error && <p className="error">{error}</p>}

      <div className="grid" aria-busy={loading}>
        {loading && !res
          ? Array.from({ length: 6 }, (_, i) => <div key={i} className="skeleton" />)
          : res?.data.map((p) => <PropertyCard key={p.id} p={p} deal={p.pricePerSqft < (medians[p.locality] ?? 0) * 0.95} />)}
      </div>
      {res && res.total === 0 && (
        <div className="empty">
          <h3>No homes match these filters</h3>
          <p className="muted">Widen the budget or clear the locality to see more listings.</p>
        </div>
      )}

      {res && res.totalPages > 1 && (
        <div className="pager">
          <button className="ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {res.page} of {res.totalPages}</span>
          <button className="ghost" disabled={page >= res.totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </>
  );
}
