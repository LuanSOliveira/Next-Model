export function ParseCurrencyToFloat(
  value: string | number | undefined | null,
): number {
  if (value === undefined || value === null) return 0;
  if (typeof value === 'number') return value;

  const cleanedValue = value.replace(/\s/g, '').replace('R$', '');

  if (cleanedValue.includes(',')) {
    return parseFloat(cleanedValue.replace(/\./g, '').replace(',', '.'));
  }

  return parseFloat(cleanedValue);
}

export function FormatToBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
