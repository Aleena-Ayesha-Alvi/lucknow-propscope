import SearchClient from "@/components/SearchClient";
import { localities, properties } from "@/lib/properties";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Find your next home in Lucknow</h1>
        <p>
          Search {properties.length} listings across {localities.length} localities, compare price per sq ft against the
          locality median, and estimate your home-loan EMI.
        </p>
        <p className="note">Demo project: listings are synthetic and generated for illustration, not real market data.</p>
      </section>
      <SearchClient localities={localities} />
    </>
  );
}
