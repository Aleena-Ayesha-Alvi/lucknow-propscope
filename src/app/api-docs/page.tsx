export const metadata = { title: "REST API — PropScope Lucknow" };

const endpoints = [
  { m: "GET", path: "/api/properties", desc: "Search listings. Query params: q, locality, type (Apartment | Independent House | Villa | Plot), bhk, minPrice, maxPrice, rera (true/false), sort (newest | price_asc | price_desc | ppsf_asc | area_desc), page, pageSize (max 50). Invalid params return 400.", example: "/api/properties?locality=Gomti%20Nagar&bhk=3&sort=price_asc" },
  { m: "GET", path: "/api/properties/:id", desc: "One listing, its price vs. the locality median (%), and up to 3 similar listings. Unknown id returns 404.", example: "/api/properties/LKO-0001" },
  { m: "GET", path: "/api/localities", desc: "Per-locality summary: listings, median price, median/min/max ₹ per sq ft, RERA share.", example: "/api/localities" },
  { m: "POST", path: "/api/emi", desc: "Body { principal, annualRatePct, years }. Returns { emi, totalPayment, totalInterest }. Invalid input returns 422.", body: '{"principal": 6000000, "annualRatePct": 8.5, "years": 20}' },
  { m: "POST", path: "/api/enquiries", desc: "Body { propertyId, name, phone, message? }. Validates an Indian mobile number and returns 201 with an enquiry id. Stored in memory only (demo).", body: '{"propertyId": "LKO-0001", "name": "Asha", "phone": "9876543210"}' },
  { m: "GET", path: "/api/health", desc: "Health check for uptime monitoring.", example: "/api/health" },
];

export default function ApiDocs() {
  return (
    <>
      <section className="page-head">
        <h1>REST API</h1>
        <p>Every page on this site is built on these JSON endpoints, implemented as Next.js route handlers with input validation and proper HTTP status codes.</p>
      </section>
      <div className="panel" style={{ margin: "22px 0 50px" }}>
        {endpoints.map((e) => (
          <div key={e.path + e.m} className="endpoint">
            <div><span className={`method ${e.m === "POST" ? "post" : ""}`}>{e.m}</span><code>{e.path}</code></div>
            <p className="muted" style={{ margin: "4px 0" }}>{e.desc}</p>
            {e.example && <a href={e.example} style={{ color: "var(--teal)", fontWeight: 600 }}><code>{e.example}</code></a>}
            {e.body && <pre>{`curl -X POST ${e.path} -H "Content-Type: application/json" -d '${e.body}'`}</pre>}
          </div>
        ))}
      </div>
    </>
  );
}
