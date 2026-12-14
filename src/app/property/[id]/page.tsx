import Link from "next/link";
import { notFound } from "next/navigation";
import EmiCalculator from "@/components/EmiCalculator";
import EnquiryForm from "@/components/EnquiryForm";
import PropertyCard from "@/components/PropertyCard";
import ArchThumb from "@/components/ArchThumb";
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
      <Link href="/" className="back">Back to search</Link>
      <div className="detail">
        <div className="panel">
          <ArchThumb type={p.type} zone={p.zone} label={`${p.locality}, ${p.zone} Lucknow`} height={260} />
          <h2>{p.title}</h2>
          <div className="price">{inr(p.price)}</div>
          <p style={{ margin: "6px 0 0" }}><span className={`badge ${badge}`}>{badgeText}</span></p>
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
          <p className="muted" style={{ marginTop: 18 }}>Listing {p.id}. Raw data: <a href={`/api/properties/${p.id}`} style={{ color: "var(--teal)", fontWeight: 600 }}>/api/properties/{p.id}</a></p>
        </div>
        <div className="sticky">
          <div className="panel"><EmiCalculator price={p.price} /></div>
          <div className="panel"><EnquiryForm propertyId={p.id} /></div>
        </div>
      </div>
      {similar.length > 0 && (
        <section style={{ marginBottom: 40 }}>
          <h3 style={{ fontSize: "1.5rem" }}>Similar {p.type.toLowerCase()}s in {p.locality}</h3>
          <div className="grid">{similar.map((s) => <PropertyCard key={s.id} p={s} />)}</div>
        </section>
      )}
    </>
  );
}
