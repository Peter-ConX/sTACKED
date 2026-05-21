import type { SkyPhase } from './timeOfDay.types';

export function getSkyPhase(date: Date = new Date()): SkyPhase {
  const hour = date.getHours() + date.getMinutes() / 60;
  if (hour >= 5 && hour < 6.5) return 'sunrise';
  if (hour >= 6.5 && hour < 11) return 'morning';
  if (hour >= 11 && hour < 14) return 'noon';
  if (hour >= 14 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 19.5) return 'sunset';
  if (hour >= 19.5 && hour < 21) return 'evening';
  return 'night';
}

export function isNightTime(phase: SkyPhase): boolean {
  return phase === 'night' || phase === 'evening';
}

export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function getCelestialProgress(date: Date = new Date(), isNight: boolean): number {
  const h = date.getHours();
  const m = date.getMinutes();
  const totalMinutes = h * 60 + m;
  if (isNight) {
    const nightStart = 21 * 60;
    let nightMinutes =
      totalMinutes >= nightStart ? totalMinutes - nightStart : totalMinutes + (24 * 60 - nightStart);
    const nightDuration = (24 - 21 + 5) * 60;
    return Math.min(1, Math.max(0, nightMinutes / nightDuration));
  }
  const dayStart = 5 * 60;
  const dayEnd = 21 * 60;
  const dayMinutes = Math.max(0, Math.min(totalMinutes - dayStart, dayEnd - dayStart));
  return dayMinutes / (dayEnd - dayStart);
}

export function getMotivationalQuote(): string {
  const quotes = [
    'Discipline today, freedom tomorrow.',
    'Small steps compound into extraordinary results.',
    'Guard your mind. Grow your wealth. Excel in purpose.',
    'Consistency beats intensity every time.',
    'Your future self is watching you right now.',
    'Study with intention. Spend with wisdom. Pray with faith.',
  ];
  return quotes[new Date().getDate() % quotes.length];
}
