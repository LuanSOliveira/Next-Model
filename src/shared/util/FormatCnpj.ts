export function formatCNPJ(cnpj: string) {
  if (!cnpj) return cnpj;

  // Regex do formato correto
  const cnpjFormattedRegex = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;

  // Se já estiver formatado, retorna normalmente
  if (cnpjFormattedRegex.test(cnpj)) {
    return cnpj;
  }

  // Remove tudo que não for número
  const digits = cnpj.replace(/\D/g, '');

  // Garante que tem 14 dígitos
  if (digits.length !== 14) {
    return cnpj;
  }

  // Formata o CNPJ
  return digits.replace(
    /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
    '$1.$2.$3/$4-$5',
  );
}
