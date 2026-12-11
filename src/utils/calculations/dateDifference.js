import { parseISODate } from '../validation/validators';

function daysInUTCMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

export function calculateDateDifference({ startDateStr, endDateStr, includeEndDate = false }) {
  const startRaw = parseISODate(startDateStr);
  if (!startRaw) {
    return { ok: false, error: 'Please enter a valid start date.' };
  }

  const endRaw = parseISODate(endDateStr);
  if (!endRaw) {
    return { ok: false, error: 'Please enter a valid end date.' };
  }

  const swapped = startRaw.getTime() > endRaw.getTime();
  const start = swapped ? endRaw : startRaw;
  const end = swapped ? startRaw : endRaw;

  const adjustedEnd = includeEndDate
    ? new Date(end.getTime() + 24 * 60 * 60 * 1000)
    : end;

  const totalDays = Math.round((adjustedEnd.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const weeks = Math.floor(totalDays / 7);
  const remainingDaysAfterWeeks = totalDays % 7;

  // Calendar breakdown (years, months, days)
  let years = adjustedEnd.getUTCFullYear() - start.getUTCFullYear();
  let months = adjustedEnd.getUTCMonth() - start.getUTCMonth();
  let days = adjustedEnd.getUTCDate() - start.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthIndex = (adjustedEnd.getUTCMonth() - 1 + 12) % 12;
    const prevMonthYear =
      adjustedEnd.getUTCMonth() === 0
        ? adjustedEnd.getUTCFullYear() - 1
        : adjustedEnd.getUTCFullYear();
    days += daysInUTCMonth(prevMonthYear, prevMonthIndex);
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  // Count business days (Mon-Fri) and weekend days
  let businessDays = 0;
  let weekendDays = 0;
  const cursor = new Date(start.getTime());
  for (let i = 0; i < totalDays; i += 1) {
    const dow = cursor.getUTCDay();
    if (dow === 0 || dow === 6) {
      weekendDays += 1;
    } else {
      businessDays += 1;
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }

  return {
    ok: true,
    swapped,
    includeEndDate,
    totalDays,
    weeks,
    remainingDaysAfterWeeks,
    years,
    months,
    days,
    businessDays,
    weekendDays,
    totalHours: totalDays * 24
  };
}
