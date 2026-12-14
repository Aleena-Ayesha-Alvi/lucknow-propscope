import type { NextRequest } from "next/server";
import { getProperty, similarProperties } from "@/lib/properties";
import { priceVsLocality } from "@/lib/stats";

// GET /api/properties/:id
export async function GET(_req: NextRequest, ctx: RouteContext<"/api/properties/[id]">) {
  const { id } = await ctx.params;
  const property = getProperty(id);
  if (!property) return Response.json({ error: `Property ${id} not found` }, { status: 404 });
  return Response.json({ property, priceVsLocalityPct: priceVsLocality(property), similar: similarProperties(property) });
}
