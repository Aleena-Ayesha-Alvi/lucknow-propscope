import Link from "next/link";
import ArchThumb from "./ArchThumb";
import type { Property } from "@/lib/types";
import { inr } from "@/lib/format";

export default function PropertyCard({ p, deal }: { p: Property; deal?: boolean }) {
  return (
    <Link href={`/property/${p.id}`} className="card">
      <ArchThumb type={p.type} zone={p.zone} label={p.locality} />
      <div className="price">{inr(p.price)}</div>
      <div className="card-title">{p.title}</div>
      <div className="muted">
        {p.bhk ? `${p.bhk} BHK, ` : ""}{p.areaSqft.toLocaleString("en-IN")} sq ft, ₹{p.pricePerSqft.toLocaleString("en-IN")} per sq ft
      </div>
      <div className="chips">
        {deal && <span className="chip deal">Below locality median</span>}
        {p.reraRegistered && <span className="chip rera">RERA</span>}
        <span className="chip">{p.furnishing}</span>
        <span className="chip">{p.listedDaysAgo === 0 ? "Listed today" : `${p.listedDaysAgo}d ago`}</span>
      </div>
    </Link>
  );
}
