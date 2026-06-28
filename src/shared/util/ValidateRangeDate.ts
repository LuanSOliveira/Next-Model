import { parseISO, isBefore, isEqual, isValid } from 'date-fns';

export function ValidateRangeDate(
  startDateStr: string,
  endDateStr: string,
): boolean {
  const startDate = parseISO(startDateStr);
  const endDate = parseISO(endDateStr);

  if (!isValid(startDate) || !isValid(endDate)) {
    return false;
  }

  return isBefore(startDate, endDate) || isEqual(startDate, endDate);
}
