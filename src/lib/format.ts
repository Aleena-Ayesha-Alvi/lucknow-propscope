/** Format rupees the Indian way: ₹85.4 L, ₹1.25 Cr. */
export function inr(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(1)} L`;
  return `₹${n.toLocaleString("en-IN")}`;
}
export const inrFull = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
