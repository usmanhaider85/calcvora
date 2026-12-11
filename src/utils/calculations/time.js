import { validateNumber } from '../validation/validators';

export function formatDurationHMS(totalSeconds) {
  const sign = totalSeconds < 0 ? '-' : '';
  const abs = Math.abs(Math.round(totalSeconds));
  const hours = Math.floor(abs / 3600);
  const minutes = Math.floor((abs % 3600) / 60);
  const seconds = abs % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return {
    formatted: `${sign}${pad(hours)}:${pad(minutes)}:${pad(seconds)}`,
    hours,
    minutes,
    seconds,
    isNegative: totalSeconds < 0
  };
}

/**
 * Mode 'arithmetic': Add or subtract two durations (h1, m1, s1) +/- (h2, m2, s2)
 * Mode 'between': Elapsed time between startTime ("HH:MM" or "HH:MM:SS") and endTime
 */
export function calculateTime({
  mode = 'arithmetic',
  operation = 'add',
  h1 = 0,
  m1 = 0,
  s1 = 0,
  h2 = 0,
  m2 = 0,
  s2 = 0,
  startTime = '09:00',
  endTime = '17:30',
  allowOvernight = true
}) {
  if (mode === 'arithmetic') {
    const checks = [
      validateNumber(h1, { label: 'Time 1 Hours', min: 0, integer: true }),
      validateNumber(m1, { label: 'Time 1 Minutes', min: 0, integer: true }),
      validateNumber(s1, { label: 'Time 1 Seconds', min: 0, integer: true }),
      validateNumber(h2, { label: 'Time 2 Hours', min: 0, integer: true }),
      validateNumber(m2, { label: 'Time 2 Minutes', min: 0, integer: true }),
      validateNumber(s2, { label: 'Time 2 Seconds', min: 0, integer: true })
    ];
    const failed = checks.find((c) => !c.valid);
    if (failed) return { ok: false, error: failed.error };

    const sec1 = checks[0].value * 3600 + checks[1].value * 60 + checks[2].value;
    const sec2 = checks[3].value * 3600 + checks[4].value * 60 + checks[5].value;
    const totalSeconds = operation === 'subtract' ? sec1 - sec2 : sec1 + sec2;
    const hms = formatDurationHMS(totalSeconds);

    return {
      ok: true,
      mode,
      operation,
      totalSeconds,
      totalMinutes: totalSeconds / 60,
      decimalHours: totalSeconds / 3600,
      ...hms
    };
  }

  if (mode === 'between') {
    const parseClock = (str, label) => {
      const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(String(str || '').trim());
      if (!m) return { valid: false, error: `${label} must be in HH:MM or HH:MM:SS format.` };
      const hh = Number(m[1]);
      const mm = Number(m[2]);
      const ss = m[3] ? Number(m[3]) : 0;
      if (hh < 0 || hh > 23 || mm < 0 || mm > 59 || ss < 0 || ss > 59) {
        return { valid: false, error: `${label} contains out-of-range time values.` };
      }
      return { valid: true, seconds: hh * 3600 + mm * 60 + ss };
    };

    const t1 = parseClock(startTime, 'Start time');
    if (!t1.valid) return { ok: false, error: t1.error };
    const t2 = parseClock(endTime, 'End time');
    if (!t2.valid) return { ok: false, error: t2.error };

    let totalSeconds = t2.seconds - t1.seconds;
    let overnight = false;
    if (totalSeconds < 0) {
      if (allowOvernight) {
        totalSeconds += 24 * 3600;
        overnight = true;
      } else {
        return { ok: false, error: 'End time must be later than start time.' };
      }
    }

    const hms = formatDurationHMS(totalSeconds);
    return {
      ok: true,
      mode,
      overnight,
      totalSeconds,
      totalMinutes: totalSeconds / 60,
      decimalHours: totalSeconds / 3600,
      ...hms
    };
  }

  return { ok: false, error: 'Unsupported time calculation mode.' };
}
