import { parseISODate } from '../validation/validators';

function daysInUTCMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

export function calculateAge({ birthDateStr, targetDateStr }) {
  const birth = parseISODate(birthDateStr);
  if (!birth) {
    return { ok: false, error: 'Please enter a valid date of birth.' };
  }

  const target = parseISODate(targetDateStr);
  if (!target) {
    return { ok: false, error: 'Please enter a valid target date.' };
  }

  if (birth.getTime() > target.getTime()) {
    return { ok: false, error: 'Date of birth cannot be later than the target date.' };
  }

  let years = target.getUTCFullYear() - birth.getUTCFullYear();
  let months = target.getUTCMonth() - birth.getUTCMonth();
  let days = target.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    months -= 1;
    const prevMonthIndex = (target.getUTCMonth() - 1 + 12) % 12;
    const prevMonthYear =
      target.getUTCMonth() === 0 ? target.getUTCFullYear() - 1 : target.getUTCFullYear();
    days += daysInUTCMonth(prevMonthYear, prevMonthIndex);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.round((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;

  // Next birthday calculation
  const bMonth = birth.getUTCMonth();
  const bDay = birth.getUTCDate();
  let nextBdayYear = target.getUTCFullYear();

  const makeBirthdayInYear = (yr) => {
    const maxDay = daysInUTCMonth(yr, bMonth);
    return new Date(Date.UTC(yr, bMonth, Math.min(bDay, maxDay)));
  };

  let nextBirthday = makeBirthdayInYear(nextBdayYear);
  if (nextBirthday.getTime() <= target.getTime()) {
    nextBdayYear += 1;
    nextBirthday = makeBirthdayInYear(nextBdayYear);
  }

  const daysUntilNextBirthday = Math.round(
    (nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
  );

  return {
    ok: true,
    years,
    months,
    days,
    totalMonths,
    totalWeeks,
    remainingWeekDays,
    totalDays,
    totalHours,
    daysUntilNextBirthday,
    nextBirthdayISO: nextBirthday.toISOString().slice(0, 10)
  };
}
