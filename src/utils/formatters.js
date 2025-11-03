export function formatCurrency(value) {
  if (typeof value !== 'number') value = Number(value) || 0;
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDateISO(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}