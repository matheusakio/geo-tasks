
export function countBy<T>(arr: T[], fn: (x: T) => string) {
  const map = new Map<string, number>();
  arr.forEach((x) => map.set(fn(x), (map.get(fn(x)) ?? 0) + 1));
  return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
}
