export function formatIDR(value?: number | null) {
  if (value == null || Number.isNaN(value)) return "N/A";
  // IDR typically doesn't use fractional digits
  try {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(value);
  } catch {
    // Fallback
    return `Rp ${Math.round(value).toLocaleString('id-ID')}`;
  }
}
