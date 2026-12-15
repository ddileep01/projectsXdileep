import { Counter, Reveal } from "./motion";
import Heatmap from "./Heatmap";
import { code } from "@/lib/content";
import { GITHUB_URL, GITHUB_USER, getGitHubStats } from "@/lib/github";

/** Live GitHub activity: streaks and a contribution calendar, as proof of consistency. */
export default async function Code() {
  const gh = await getGitHubStats();
  if (!gh) return null;

  const stats = [
    { value: String(gh.total), label: "Contributions this year" },
    { value: String(gh.activeDays), label: "Days I shipped code" },
    { value: String(gh.longestStreak), label: "Longest streak, days" },
    { value: `${gh.activeWeeks}/${gh.weeks}`, label: "Weeks with commits" },
  ];

  return (
    <section id="code" className="section code">
      <Reveal className="center">
        <p className="eyebrow">{code.eyebrow}</p>
        <h2 className="display lg narrow">{code.title}</h2>
        <p className="sub">{code.intro}</p>
      </Reveal>

      <Reveal className="code-card hairline">
        <div className="code-panel">
          <dl className="code-stats">
            {stats.map((s, i) => (
              <div key={s.label}>
                <dd>
                  <Counter value={s.value} delay={i * 0.1} />
                </dd>
                <dt>{s.label}</dt>
              </div>
            ))}
          </dl>
          <Heatmap days={gh.days} highlight={gh.bestDay} />
        </div>
        <div className="reel-foot">
          <div>
            <p className="t">
              {gh.currentStreak > 1 ? (
                <>
                  <span className="pulse" aria-hidden="true" />
                  On a {gh.currentStreak}-day streak right now
                </>
              ) : (
                `@${GITHUB_USER} on GitHub`
              )}
            </p>
            <p className="s">{code.foot}</p>
          </div>
          <a className="btn sm" href={GITHUB_URL}>
            {code.cta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
