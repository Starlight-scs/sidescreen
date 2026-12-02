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

// "December 2, 2026" — month, day, year. No weekday, no ordinal.
const dateFormat = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: TIME_ZONE,
});

export function formatDate(d: Date): string {
  return dateFormat.format(d);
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
