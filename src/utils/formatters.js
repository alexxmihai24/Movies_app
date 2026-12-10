/**
 * Formatea una cantidad numérica en dólares estadounidenses (USD).
 */
export function formatBudget(amount) {
  if (!amount || amount <= 0) {
    return 'No disponible';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Redondea la puntuación media a 1 decimal.
 */
export function formatRating(voteAverage) {
  if (typeof voteAverage !== 'number') return 'N/A';
  return voteAverage.toFixed(1);
}
