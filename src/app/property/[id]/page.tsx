import Link from "next/link";
import { notFound } from "next/navigation";
import EmiCalculator from "@/components/EmiCalculator";
import EnquiryForm from "@/components/EnquiryForm";
import PropertyCard from "@/components/PropertyCard";
import { getProperty, properties, similarProperties } from "@/lib/properties";
import { priceVsLocality } from "@/lib/stats";
import { inr } from "@/lib/format";

export function generateStaticParams() {
  return properties.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/property/[id]">) {
  const p = getProperty((await params).id);
  return { title: p ? `${p.title} — PropScope Lucknow` : "Not found" };
}

export default async function PropertyPage({ params }: PageProps<"/property/[id]">) {
  const { id } = await params;
  const p = getProperty(id);
  if (!p) notFound();
  const diff = priceVsLocality(p);
  const badge = diff <= -5 ? "good" : diff >= 5 ? "bad" : "neutral";
  const badgeText = diff === 0 ? "At locality median" : `${Math.abs(diff)}% ${diff < 0 ? "below" : "above"} ${p.locality} median ₹/sq ft`;
  const similar = similarProperties(p);

  return (
    <>
      <p style={{ marginTop: 20 }}><Link href="/" className="muted">← Back to search</Link></p>
      <div className="detail">
        <div className="panel">
          <div className="thumb" style={{ height: 150 }}>{p.type} · {p.locality}, Lucknow</div>
          <h2 style={{ margin: "14px 0 4px" }}>{p.title}</h2>
          <div className="price">{inr(p.price)}</div>
          <span className={`badge ${badge}`}>{badgeText}</span>
          <div className="facts">
            <div><span className="muted">Area</span><b>{p.areaSqft.toLocaleString("en-IN")} sq ft</b></div>
            <div><span className="muted">Price / sq ft</span><b>₹{p.pricePerSqft.toLocaleString("en-IN")}</b></div>
            <div><span className="muted">Configuration</span><b>{p.bhk ? `${p.bhk} BHK` : "Plot"}</b></div>
            <div><span className="muted">Furnishing</span><b>{p.furnishing}</b></div>
            <div><span className="muted">Age</span><b>{p.ageYears === 0 ? "New" : `${p.ageYears} yrs`}</b></div>
            <div><span className="muted">RERA</span><b>{p.reraRegistered ? "Registered" : "Not listed"}</b></div>
          </div>
          <h3>Amenities</h3>
          <div className="chips">{p.amenities.map((a) => <span key={a} className="chip">{a}</span>)}</div>
          <p className="muted" style={{ marginTop: 16 }}>Listing ID {p.id} · {p.zone} Lucknow · JSON: <a href={`/api/properties/${p.id}`}>/api/properties/{p.id}</a></p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="panel"><EmiCalculator price={p.price} /></div>
          <div className="panel"><EnquiryForm propertyId={p.id} /></div>
        </div>
      </div>
      {similar.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h3>Similar {p.type.toLowerCase()}s in {p.locality}</h3>
          <div className="grid">{similar.map((s) => <PropertyCard key={s.id} p={s} />)}</div>
        </section>
      )}
    </>
  );
}
