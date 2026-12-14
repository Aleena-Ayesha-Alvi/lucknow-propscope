import { localityStats } from "@/lib/stats";

// GET /api/localities — per-locality market summary
export async function GET() {
  return Response.json({ data: localityStats() });
}
