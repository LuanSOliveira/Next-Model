import { format, isValid, parse } from 'date-fns';

function isDateInFormat(input: string, dateFormat: string): boolean {
  const parsedDate = parse(input, dateFormat, new Date());

  if (!isValid(parsedDate)) return false;

  return format(parsedDate, dateFormat) === input;
}

export function FormatDateToBR(input: string): string {
  if (isDateInFormat(input, 'dd/MM/yyyy')) {
    return input;
  }

  const parsedDate = parse(input, 'yyyy-MM-dd', new Date());

  if (!isValid(parsedDate)) {
    throw new Error('Data inválida');
  }

  return format(parsedDate, 'dd/MM/yyyy');
}

export function FormatDateToISO(input: string): string {
  if (isDateInFormat(input, 'yyyy-MM-dd')) {
    return input;
  }

  const parsedDate = parse(input, 'dd/MM/yyyy', new Date());

  if (!isValid(parsedDate)) {
    throw new Error('Data inválida');
  }

  return format(parsedDate, 'yyyy-MM-dd');
}

export function FormatMonthYearToBR(input: string): string {
  // Se já estiver no formato MM/yyyy, retorna direto
  const monthYearFormattedRegex = /^(0[1-9]|1[0-2])\/\d{4}$/;

  if (monthYearFormattedRegex.test(input)) {
    return input;
  }

  // Faz o parse do formato yyyy-MM
  const parsedDate = parse(input, 'yyyy-MM', new Date());

  if (!isValid(parsedDate)) {
    throw new Error('Data inválida');
  }

  return format(parsedDate, 'MM/yyyy');
}

export function FormatDateTimeToBR(input: string): string {
  const parsedDate = parse(input, "yyyy-MM-dd'T'HH:mm:ss", new Date());

  if (!isValid(parsedDate)) {
    throw new Error('Data inválida');
  }

  return format(parsedDate, 'dd/MM/yyyy HH:mm');
}
