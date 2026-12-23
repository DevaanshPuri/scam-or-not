import { bank } from "./bank";
export function shuffle<T>(array: T[]) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function start(level: string, timed: boolean) {
  const deck = (scam: boolean) =>
    shuffle(
      bank.filter((m) => m.level === level && m.scam === scam).map((m) => m.id),
    );
  const safe = deck(false);
  return {
    level,
    timed,
    pairs: deck(true).map((id, i) => shuffle([id, safe[i]])),
    answers: [] as number[],
    round: 0,
    seconds: 30,
  };
}
export type Game = ReturnType<typeof start>;
export function stats(g: Game) {
  let points = 0,
    streak = 0,
    correct = 0,
    gain = 0;
  const misses: number[] = [];
  g.answers.forEach((a, i) => {
    if (bank[a]?.scam) {
      correct++;
      streak++;
      gain = 100 + 25 * (streak - 1);
      points += gain;
    } else {
      streak = gain = 0;
      misses.push(i);
    }
  });
  return { correct, streak, gain, points, misses };
}
export function read<T>(key: string, fallback: T): T {
  try {
    return (
      JSON.parse(localStorage.getItem("son1-" + key) ?? "null") ?? fallback
    );
  } catch {
    return fallback;
  }
}
export function save(key: string, value: unknown) {
  try {
    localStorage.setItem("son1-" + key, JSON.stringify(value));
  } catch {}
}
