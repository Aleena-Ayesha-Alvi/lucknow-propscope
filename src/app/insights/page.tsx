import Link from "next/link";
import { localityStats } from "@/lib/stats";
import { inr } from "@/lib/format";

export const metadata = { title: "Locality prices — PropScope Lucknow" };

export default function Insights() {
  const stats = localityStats();
  const lo = Math.floor(Math.min(...stats.map((s) => s.minPricePerSqft)) / 1000) * 1000;
  const hi = Math.ceil(Math.max(...stats.map((s) => s.maxPricePerSqft)) / 1000) * 1000;
  const pos = (v: number) => ((v - lo) / (hi - lo)) * 100;
  return (
    <>
      <section className="page-head">
        <h1>What a square foot costs, locality by locality</h1>
        <p>Each bar spans ₹{lo.toLocaleString("en-IN")} to ₹{hi.toLocaleString("en-IN")} per sq ft. The shaded part is the locality&apos;s price range and the marker is its median. Select a locality to see its listings.</p>
        <p className="note">Figures come from the synthetic demo dataset, served by /api/localities.</p>
      </section>
      <div className="loc-list">
        {stats.map((s) => (
          <Link key={s.locality} href={`/?locality=${encodeURIComponent(s.locality)}`} className="loc">
            <div><b>{s.locality}</b><div className="muted">{s.zone} Lucknow, {s.listings} listings</div></div>
            <div className="range" title={`₹${s.minPricePerSqft}–₹${s.maxPricePerSqft}`}>
              <i style={{ left: `${pos(s.minPricePerSqft)}%`, width: `${pos(s.maxPricePerSqft) - pos(s.minPricePerSqft)}%` }} />
              <em style={{ left: `calc(${pos(s.medianPricePerSqft)}% - 2px)` }} />
            </div>
            <div><b>₹{s.medianPricePerSqft.toLocaleString("en-IN")}</b><div className="muted">median per sq ft</div></div>
            <div className="hide-sm"><b>{inr(s.medianPrice)}</b><div className="muted">median price</div></div>
          </Link>
        ))}
      </div>
    </>
  );
}
