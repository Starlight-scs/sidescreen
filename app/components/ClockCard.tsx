'use client';

import { useEffect, useState } from 'react';

// Pin locale + time zone explicitly. With no arguments, toLocaleTimeString()
// follows each screen's OS locale — which is how the lobby displays ended up
// on a 24-hour clock ("15:40:00"). The building wants 12-hour ("3:40 PM").
const TIME_ZONE = 'America/Chicago';

const timeFormat = new Intl.DateTimeFormat('en-US', {
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: TIME_ZONE,
});

const dateParts = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  timeZone: TIME_ZONE,
});

// 1st, 2nd, 3rd, 4th ... 11th, 12th, 13th ... 21st, 22nd, 23rd ... 31st
function ordinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

// "Monday, November 30th"
export function formatDate(d: Date): string {
  const parts = Object.fromEntries(
    dateParts.formatToParts(d).map((p) => [p.type, p.value])
  );
  return `${parts.weekday}, ${parts.month} ${ordinal(Number(parts.day))}`;
}

export function ClockCard() {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) return null; // <-- avoid rendering server value

  return (
    <div className="flex flex-col items-center justify-center p-4 text-white">
      <p className="text-5xl font-mono tracking-tight">
        {timeFormat.format(time)}
      </p>
      <p className="text-lg text-gray-400">
        {formatDate(time)}
      </p>
    </div>
  );
}
