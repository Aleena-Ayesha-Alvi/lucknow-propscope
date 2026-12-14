import type { NextRequest } from "next/server";
import { parseQuery, QueryError, searchProperties } from "@/lib/properties";

// GET /api/properties?q=&locality=&type=&bhk=&minPrice=&maxPrice=&rera=&sort=&page=&pageSize=
export async function GET(req: NextRequest) {
  try {
    const query = parseQuery(req.nextUrl.searchParams);
    return Response.json(searchProperties(query));
  } catch (e) {
    if (e instanceof QueryError) return Response.json({ error: e.message }, { status: 400 });
    throw e;
  }
}
