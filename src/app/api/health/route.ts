import { connection } from "next/server";
import { properties } from "@/lib/properties";

export async function GET() {
  await connection();
  return Response.json({ status: "ok", listings: properties.length, time: new Date().toISOString() });
}
