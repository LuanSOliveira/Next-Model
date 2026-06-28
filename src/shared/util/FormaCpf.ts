export function formatCPF(cpf: string) {
  if (!cpf) return cpf;

  // Regex do formato correto
  const cpfFormattedRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;

  // Se já estiver formatado, retorna normalmente
  if (cpfFormattedRegex.test(cpf)) {
    return cpf;
  }

  // Remove tudo que não for número
  const digits = cpf.replace(/\D/g, '');

  // Garante que tem 11 dígitos
  if (digits.length !== 11) {
    return cpf;
  }

  // Formata o CPF
  return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}
