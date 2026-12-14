import { calculateEmi, validateEmi, type EmiInput } from "@/lib/emi";

// POST /api/emi  { principal, annualRatePct, years }
export async function POST(req: Request) {
  let body: Partial<EmiInput>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Body must be valid JSON" }, { status: 400 });
  }
  const err = validateEmi(body);
  if (err) return Response.json({ error: err }, { status: 422 });
  return Response.json(calculateEmi(body as EmiInput));
}
