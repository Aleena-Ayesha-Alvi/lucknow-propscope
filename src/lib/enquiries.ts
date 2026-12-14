import { getProperty } from "./properties";

export interface Enquiry {
  id: string;
  propertyId: string;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
}

// In-memory store: resets on each server restart (demo only, no database).
const store: Enquiry[] = [];

export function validateEnquiry(body: unknown): { ok: true; value: Omit<Enquiry, "id" | "createdAt"> } | { ok: false; errors: string[] } {
  const b = (body ?? {}) as Record<string, unknown>;
  const errors: string[] = [];
  const name = typeof b.name === "string" ? b.name.trim() : "";
  const phone = typeof b.phone === "string" ? b.phone.replace(/[\s-]/g, "") : "";
  const message = typeof b.message === "string" ? b.message.trim() : "";
  const propertyId = typeof b.propertyId === "string" ? b.propertyId : "";
  if (name.length < 2 || name.length > 60) errors.push("name must be 2–60 characters");
  if (!/^(\+91)?[6-9]\d{9}$/.test(phone)) errors.push("phone must be a valid 10-digit Indian mobile number");
  if (message.length > 500) errors.push("message must be at most 500 characters");
  if (!getProperty(propertyId)) errors.push("propertyId does not exist");
  return errors.length ? { ok: false, errors } : { ok: true, value: { name, phone, message, propertyId } };
}

export function saveEnquiry(e: Omit<Enquiry, "id" | "createdAt">): Enquiry {
  const saved = { ...e, id: `ENQ-${store.length + 1}`, createdAt: new Date().toISOString() };
  store.push(saved);
  return saved;
}

export const enquiryCount = () => store.length;
