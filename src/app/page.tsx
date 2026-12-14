import ArchThumb from "@/components/ArchThumb";
import SearchClient from "@/components/SearchClient";
import Link from "next/link";
import { localities, properties } from "@/lib/properties";
import { localityStats } from "@/lib/stats";
import { inr } from "@/lib/format";

export default function Home() {
  const stats = localityStats();
  const medians = Object.fromEntries(stats.map((s) => [s.locality, s.medianPricePerSqft]));
  // Featured: the listing furthest below its locality median (best relative value).
  const featured = [...properties]
    .filter((p) => p.reraRegistered && p.type !== "Plot")
    .sort((a, b) => a.pricePerSqft / medians[a.locality] - b.pricePerSqft / medians[b.locality])[0];
  const pctBelow = Math.round((1 - featured.pricePerSqft / medians[featured.locality]) * 100);

  return (
    <>
      <section className="hero">
        <div>
          <h1>Find a home in Lucknow, priced in context.</h1>
          <p className="lede">
            Every listing is compared with the median price per sq ft of its locality, so you can see a fair deal before you call.
          </p>
          <div className="hero-facts">
            <div><b>{properties.length}</b><span>listings</span></div>
            <div><b>{localities.length}</b><span>localities</span></div>
            <div><b>₹{(stats[stats.length - 1].medianPricePerSqft / 1000).toFixed(1)}k–{(stats[0].medianPricePerSqft / 1000).toFixed(1)}k</b><span>median per sq ft</span></div>
          </div>
        </div>
        <Link href={`/property/${featured.id}`} className="hero-feature" aria-label={`Best value today: ${featured.title}`}>
          <ArchThumb type={featured.type} zone={featured.zone} height={300} />
          <div className="feature-card">
            <small>Best value today, {pctBelow}% below the {featured.locality} median</small>
            <div className="price">{inr(featured.price)}</div>
            <div className="muted">{featured.title}</div>
          </div>
        </Link>
      </section>
      <SearchClient localities={localities} medians={medians} />
      <p className="note" style={{ marginBottom: 40 }}>Demo project: listings are synthetic and generated for illustration, not real market data.</p>
    </>
  );
}
