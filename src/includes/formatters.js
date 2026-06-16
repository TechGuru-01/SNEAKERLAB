/**
 * Formatting helpers for the Sneaker Lab application.
 */

export function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

export function uppercase(str) {
  return str ? String(str).toUpperCase() : "";
}
