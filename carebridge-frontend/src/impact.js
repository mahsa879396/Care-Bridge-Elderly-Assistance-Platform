// impact.js: the calculation behind the volunteer's "Your social impact" card.
// Kept in its own file so it is easy to read and to explain.

// The medal levels: how many finished requests each one needs.
const MEDALS = [
  { key: "bronze", needed: 1 },
  { key: "silver", needed: 5 },
  { key: "gold", needed: 10 },
  { key: "platinum", needed: 15 },
];

// Works out the numbers shown on the card from the list of requests.
export function calculateImpact(requests) {
  // Only finished (Completed) requests count.
  const completed = requests.filter((r) => r.status === "Completed");

  // Different seniors helped: count each senior only once.
  // "senior" can be a full object (with _id) or just an id.
  const seniorIds = new Set(completed.map((r) => String(r.senior?._id ?? r.senior)));

  // Average of the ratings the seniors gave (only requests that have a rating).
  const ratings = completed.map((r) => r.rating).filter((n) => typeof n === "number");
  const average = ratings.length
    ? ratings.reduce((sum, n) => sum + n, 0) / ratings.length
    : null;

  // The highest medal reached, and the next one to aim for.
  const count = completed.length;
  const current = [...MEDALS].reverse().find((m) => count >= m.needed) || null;
  const next = MEDALS.find((m) => count < m.needed) || null;

  // Progress bar: how far from the current level to the next one (0 to 100).
  let progress = 100;
  if (next) {
    const start = current ? current.needed : 0;
    progress = Math.round(((count - start) / (next.needed - start)) * 100);
  }

  return {
    completedCount: count,
    seniorsHelped: seniorIds.size,
    average,
    ratingCount: ratings.length,
    current,
    next,
    remaining: next ? next.needed - count : 0,
    progress,
  };
}
