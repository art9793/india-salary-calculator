/**
 * Indian number formatting utilities.
 * Pure TypeScript, zero React dependencies.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const inrNumberFormatter = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Format a number in Indian currency format.
 * e.g., 100000 -> "₹1,00,000"
 */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

/**
 * Format a number with Indian commas but no ₹ symbol.
 * e.g., 100000 -> "1,00,000"
 */
export function formatIndianNumber(amount: number): string {
  return inrNumberFormatter.format(Math.round(amount));
}

/**
 * Format a number in compact Indian format.
 * e.g., 1250000 -> "₹12.5L", 10000000 -> "₹1Cr"
 */
export function formatINRCompact(amount: number): string {
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';

  if (abs >= 10000000) {
    const cr = abs / 10000000;
    const formatted = cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(1).replace(/\.0$/, '');
    return `${sign}₹${formatted}Cr`;
  }

  if (abs >= 100000) {
    const lakh = abs / 100000;
    const formatted = lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(1).replace(/\.0$/, '');
    return `${sign}₹${formatted}L`;
  }

  if (abs >= 1000) {
    const k = abs / 1000;
    const formatted = k % 1 === 0 ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, '');
    return `${sign}₹${formatted}K`;
  }

  return `${sign}₹${Math.round(abs)}`;
}

/**
 * Parse a formatted INR string back to a number.
 * Strips ₹, commas, and whitespace.
 */
export function parseINR(formatted: string): number {
  const cleaned = formatted.replace(/[₹,\s]/g, '');
  const num = Number(cleaned);
  return isNaN(num) ? 0 : num;
}
