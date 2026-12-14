import Link from "next/link";
import { localityStats } from "@/lib/stats";
import { inr } from "@/lib/format";

export const metadata = { title: "Market insights — PropScope Lucknow" };

export default function Insights() {
  const stats = localityStats();
  const max = Math.max(...stats.map((s) => s.medianPricePerSqft));
  return (
    <>
      <section className="hero">
        <h1>Lucknow locality insights</h1>
        <p>Median price per sq ft, price range and RERA share for each locality, computed from current listings by <code>/api/localities</code>.</p>
        <p className="note">Figures come from the synthetic demo dataset and are not real market rates.</p>
      </section>
      <div style={{ overflowX: "auto", margin: "18px 0 40px" }}>
        <table>
          <thead>
            <tr><th>Locality</th><th className="hide-sm">Zone</th><th>Listings</th><th>Median ₹/sq ft</th><th className="hide-sm" style={{ width: "26%" }}></th><th>Median price</th><th className="hide-sm">RERA</th></tr>
          </thead>
          <tbody>
            {stats.map((s) => (
              <tr key={s.locality}>
                <td><Link href={`/?locality=${encodeURIComponent(s.locality)}`}><b>{s.locality}</b></Link></td>
                <td className="hide-sm">{s.zone}</td>
                <td>{s.listings}</td>
                <td>₹{s.medianPricePerSqft.toLocaleString("en-IN")}<div className="muted" style={{ fontSize: ".75rem" }}>₹{s.minPricePerSqft.toLocaleString("en-IN")}–{s.maxPricePerSqft.toLocaleString("en-IN")}</div></td>
                <td className="hide-sm"><div className="bar" style={{ width: `${(s.medianPricePerSqft / max) * 100}%` }} /></td>
                <td>{inr(s.medianPrice)}</td>
                <td className="hide-sm">{s.reraShare}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
