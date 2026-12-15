import { cache } from "react";

export const GITHUB_USER = "ddileep01";
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;

/** Refresh the contribution data every 6 hours. */
const REVALIDATE = 6 * 60 * 60;

export type Day = { date: string; count: number; level: number };

export type GitHubStats = {
  days: Day[];
  total: number;
  activeDays: number;
  currentStreak: number;
  longestStreak: number;
  activeWeeks: number;
  weeks: number;
  bestDay: Day;
};

/**
 * Reads the public contribution calendar from GitHub's profile page (no token needed).
 * Each day cell carries its date and level; its tooltip carries the exact count.
 */
function parse(html: string): Day[] {
  const tips = new Map<string, string>();
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) tips.set(m[1], m[2]);

  const days: Day[] = [];
  for (const m of html.matchAll(/<td\b[^>]*class="ContributionCalendar-day"[^>]*>/g)) {
    const attr = (k: string) => m[0].match(new RegExp(`\\b${k}="([^"]*)"`))?.[1];
    const date = attr("data-date");
    if (!date) continue;
    const tip = tips.get(attr("id") ?? "") ?? "";
    const count = Number(tip.match(/^([\d,]+) contribution/)?.[1].replace(/,/g, "") ?? 0);
    days.push({ date, count, level: Number(attr("data-level") ?? 0) });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

function summarise(days: Day[]): GitHubStats {
  let longest = 0;
  for (let i = 0, run = 0; i < days.length; i++) {
    run = days[i].count ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  // Today isn't over yet, so a streak still counts if it ran through yesterday.
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  let current = 0;
  while (i >= 0 && days[i].count > 0) {
    current++;
    i--;
  }

  const weekly = new Map<number, number>();
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  days.forEach((d, j) => {
    const w = Math.floor((j + firstDow) / 7);
    weekly.set(w, (weekly.get(w) ?? 0) + d.count);
  });

  return {
    days,
    total: days.reduce((s, d) => s + d.count, 0),
    activeDays: days.filter((d) => d.count).length,
    currentStreak: current,
    longestStreak: longest,
    activeWeeks: [...weekly.values()].filter(Boolean).length,
    weeks: weekly.size,
    bestDay: days.reduce((a, b) => (b.count > a.count ? b : a)),
  };
}

/** Last year of contributions, or null if GitHub can't be reached (the widget then hides). */
export const getGitHubStats = cache(async (): Promise<GitHubStats | null> => {
  try {
    const res = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
      next: { revalidate: REVALIDATE },
      headers: { "User-Agent": "portfolio-site" },
    });
    if (!res.ok) return null;
    const days = parse(await res.text());
    return days.length ? summarise(days) : null;
  } catch {
    return null;
  }
});
