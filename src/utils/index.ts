// Season day calculation
function getSeasonStartDate(date: Date): Date {
  const month = date.getMonth(); // 0-indexed
  const year = date.getFullYear();
  // Spring: Mar 1, Summer: Jun 1, Autumn: Sep 1, Winter: Dec 1
  if (month >= 2 && month <= 4) return new Date(year, 2, 1);   // March 1
  if (month >= 5 && month <= 7) return new Date(year, 5, 1);   // June 1
  if (month >= 8 && month <= 10) return new Date(year, 8, 1);  // September 1
  // Winter: Dec of current or last year
  if (month === 11) return new Date(year, 11, 1);
  return new Date(year - 1, 11, 1); // Jan/Feb -> prev Dec 1
}

export function getDayOfSeason(date: Date): number {
  const seasonStart = getSeasonStartDate(date);
  const diff = date.getTime() - seasonStart.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
}

export function calculatePointsForDay(dayNumber: number): number {
  if (dayNumber === 1) return 2;
  if (dayNumber === 2) return 3;
  let prev2 = 2;
  let prev1 = 3;
  for (let i = 3; i <= dayNumber; i++) {
    const current = Math.round(prev2 * 1.0 + prev1 * 0.6);
    prev2 = prev1;
    prev1 = current;
  }
  return prev1;
}

export function calculateTodayPoints(): number {
  const today = new Date();
  const dayOfSeason = getDayOfSeason(today);
  return calculatePointsForDay(dayOfSeason);
}

export function formatPoints(points: number): string {
  if (points > 1000) {
    return Math.round(points / 1000) + 'K';
  }
  return points.toString();
}

export function formatTransactionDate(dateStr: string): string {
  const date = new Date(dateStr);
  const today = new Date();
  const oneWeekAgo = new Date(today);
  oneWeekAgo.setDate(today.getDate() - 7);

  if (date >= oneWeekAgo) {
    const diffDays = Math.floor((today.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return days[date.getDay()];
  }

  return date.toLocaleDateString('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' });
}

export function formatAmount(amount: number, type: 'Payment' | 'Credit'): string {
  if (type === 'Payment') {
    return `+$${amount.toFixed(2)}`;
  }
  return `$${amount.toFixed(2)}`;
}

export function generateCardBalance(): number {
  return Math.round(Math.random() * 150000) / 100; // up to $1500
}
