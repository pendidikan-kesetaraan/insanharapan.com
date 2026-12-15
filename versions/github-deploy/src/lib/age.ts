export interface ExactAge {
  years: number;
  months: number;
  days: number;
  formatted: string;
  isValid: boolean;
}

/**
 * Calculates exact calendar age in "... Tahun ... Bulan ... Hari"
 * accurately accounting for leap years and varying month lengths.
 * Always evaluated dynamically against `referenceDate` (defaults to today).
 */
export function calculateExactAge(
  dobISO: string | null | undefined,
  referenceDate: Date = new Date()
): ExactAge {
  if (!dobISO || !/^\d{4}-\d{2}-\d{2}$/.test(dobISO)) {
    return { years: 0, months: 0, days: 0, formatted: '', isValid: false };
  }

  const [yStr, mStr, dStr] = dobISO.split('-');
  const birthYear = Number(yStr);
  const birthMonth = Number(mStr);
  const birthDay = Number(dStr);

  const todayYear = referenceDate.getFullYear();
  const todayMonth = referenceDate.getMonth() + 1;
  const todayDay = referenceDate.getDate();

  const birthDateObj = new Date(birthYear, birthMonth - 1, birthDay);
  const todayDateObj = new Date(todayYear, todayMonth - 1, todayDay);

  if (
    Number.isNaN(birthDateObj.getTime()) ||
    birthDateObj.getFullYear() !== birthYear ||
    birthDateObj.getMonth() + 1 !== birthMonth ||
    birthDateObj.getDate() !== birthDay ||
    birthDateObj > todayDateObj
  ) {
    return { years: 0, months: 0, days: 0, formatted: '', isValid: false };
  }

  let years = todayYear - birthYear;
  let months = todayMonth - birthMonth;
  let days = todayDay - birthDay;

  if (days < 0) {
    months -= 1;
    // Number of days in the month preceding todayMonth
    const daysInPrevMonth = new Date(todayYear, todayMonth - 1, 0).getDate();
    days += daysInPrevMonth;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return {
    years,
    months,
    days,
    formatted: `${years} Tahun ${months} Bulan ${days} Hari`,
    isValid: true,
  };
}

/**
 * Formats YYYY-MM-DD into dd/mm/yyyy
 */
export function formatDateDDMMYYYY(isoDate: string | null | undefined): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return '';
  const [y, m, d] = isoDate.split('-');
  return `${d}/${m}/${y}`;
}

/**
 * Parses dd/mm/yyyy into YYYY-MM-DD if valid
 */
export function parseDDMMYYYYToISO(display: string): string | null {
  const match = display.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) return null;
  const [, dStr, mStr, yStr] = match;
  const d = Number(dStr);
  const m = Number(mStr);
  const y = Number(yStr);
  const dt = new Date(y, m - 1, d);
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getFullYear() !== y ||
    dt.getMonth() + 1 !== m ||
    dt.getDate() !== d
  ) {
    return null;
  }
  return `${yStr}-${mStr}-${dStr}`;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
