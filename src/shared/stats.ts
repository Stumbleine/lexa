export type PageStats = { total: number; stats: Record<string, number> };

export function countGroup(page: PageStats, types: readonly string[]) {
  page.total++;
  for (const type of types) page.stats[type] = (page.stats[type] ?? 0) + 1;
}
