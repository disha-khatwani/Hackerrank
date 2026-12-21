export const money = (n: number) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const pct = (n: number) => `-${n.toFixed(2)}%`;

export const VAT_RATE = 0.05;
/** VAT contained in a VAT-inclusive amount. */
export const vatOf = (gross: number) => gross - gross / (1 + VAT_RATE);

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
