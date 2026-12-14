import { saveEnquiry, validateEnquiry } from "@/lib/enquiries";

// POST /api/enquiries  { propertyId, name, phone, message? }
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  const result = validateEnquiry(body);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 422 });
  const saved = saveEnquiry(result.value);
  return Response.json({ id: saved.id, createdAt: saved.createdAt }, { status: 201 });
}
