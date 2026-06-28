export function ShowListTextValidator(value: string | undefined) {
  if (value) {
    return value;
  } else {
    return '-';
  }
}
