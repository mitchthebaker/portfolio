import { useEffect, useMemo, useState } from 'react';
import { profile } from '../content.ts';

/** Live local time in San Francisco, ticking every second. */
export default function Clock({ className }: { className?: string }) {
  const format = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        timeZone: profile.timeZone,
        hour: 'numeric',
        minute: '2-digit',
        second: '2-digit',
      }),
    [],
  );
  const [time, setTime] = useState(() => format.format(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(format.format(new Date())), 1000);
    return () => window.clearInterval(id);
  }, [format]);

  return (
    <span className={className}>
      {profile.timeZoneLabel} <time>{time}</time>
    </span>
  );
}
