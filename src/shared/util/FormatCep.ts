export function FormatCEP(cep: string) {
  // Remove tudo que não for número
  cep = cep.replace(/\D/g, '');

  // Verifica se já tem hífen
  if (cep.includes('-')) {
    return cep;
  }

  // Verifica se tem 8 dígitos e insere hífen no formato XXXXX-XXX
  if (cep.length === 8) {
    return cep.slice(0, 5) + '-' + cep.slice(5);
  }

  // Se não tiver 8 dígitos, retorna original
  return cep;
}
