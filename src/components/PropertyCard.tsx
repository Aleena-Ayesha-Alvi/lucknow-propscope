import Link from "next/link";
import type { Property } from "@/lib/types";
import { inr } from "@/lib/format";

export default function PropertyCard({ p }: { p: Property }) {
  return (
    <Link href={`/property/${p.id}`} className="card">
      <div className="thumb">{p.type} · {p.locality}</div>
      <div className="price">{inr(p.price)}</div>
      <div><b>{p.title}</b></div>
      <div className="muted">
        {p.bhk ? `${p.bhk} BHK · ` : ""}{p.areaSqft.toLocaleString("en-IN")} sq ft · ₹{p.pricePerSqft.toLocaleString("en-IN")}/sq ft
      </div>
      <div className="chips">
        {p.reraRegistered && <span className="chip rera">RERA</span>}
        <span className="chip">{p.furnishing}</span>
        <span className="chip">{p.listedDaysAgo === 0 ? "Listed today" : `${p.listedDaysAgo}d ago`}</span>
      </div>
    </Link>
  );
}
