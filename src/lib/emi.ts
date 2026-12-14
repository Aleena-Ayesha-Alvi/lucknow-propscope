export interface EmiInput {
  principal: number;
  annualRatePct: number;
  years: number;
}
export interface EmiResult {
  emi: number;
  totalPayment: number;
  totalInterest: number;
}

export function validateEmi(i: Partial<EmiInput>): string | null {
  const { principal, annualRatePct, years } = i;
  if (typeof principal !== "number" || !(principal > 0) || principal > 1e10) return "principal must be a positive number";
  if (typeof annualRatePct !== "number" || annualRatePct < 0 || annualRatePct > 30) return "annualRatePct must be between 0 and 30";
  if (typeof years !== "number" || !Number.isInteger(years) || years < 1 || years > 40) return "years must be an integer between 1 and 40";
  return null;
}

/** Standard reducing-balance EMI: P·r·(1+r)^n / ((1+r)^n − 1). */
export function calculateEmi({ principal, annualRatePct, years }: EmiInput): EmiResult {
  const n = years * 12;
  const r = annualRatePct / 12 / 100;
  const emi = r === 0 ? principal / n : (principal * r * (1 + r) ** n) / ((1 + r) ** n - 1);
  const totalPayment = emi * n;
  return { emi: Math.round(emi), totalPayment: Math.round(totalPayment), totalInterest: Math.round(totalPayment - principal) };
}
