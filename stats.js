
export function calculateStats(workouts) {
  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0);

  const freq = {};
  workouts.forEach(w => {
    freq[w.activity] = (freq[w.activity] || 0) + 1;
  });

  const mostFrequent = Object.keys(freq).length
    ? Object.keys(freq).reduce((a,b)=> freq[a]>freq[b]?a:b)
    : "None";

  const today = new Date();
  let streak = 0;
  let checkDate = new Date();

  while (true) {
    const dateStr = checkDate.toLocaleDateString();
    const found = workouts.some(w => w.date === dateStr);
    if (found) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else break;
  }

  const weekStart = new Date();
  weekStart.setDate(today.getDate() - 7);

  const weekly = workouts.filter(w => new Date(w.date) >= weekStart).length;

  return { totalMinutes, mostFrequent, streak, weekly };
}
