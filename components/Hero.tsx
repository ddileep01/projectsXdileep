import { BlurWords, Counter, Reveal } from "./motion";
import { CONTACT_HREF, hero } from "@/lib/content";
import { getGitHubStats } from "@/lib/github";

export default async function Hero() {
  const gh = await getGitHubStats();
  const stats = hero.stats.map((s) => ("live" in s && s.live === "github" && gh ? { ...s, value: String(gh.total) } : s));

  return (
    <section id="top" className="hero">
      {hero.video ? (
        <video
          className="hero-bg"
          src={hero.video}
          poster={hero.poster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
        />
      ) : (
        <div className="hero-bg placeholder-glow" aria-hidden="true" />
      )}
      {/* Dim, then a vignette and top/bottom shading so the nav, title and stats stay readable. */}
      <div className="hero-dim" aria-hidden="true" />
      <div className="hero-vignette" aria-hidden="true" />

      <div className="hero-inner">
        <Reveal now delay={0.05}>
          <a className="hero-badge" href={hero.badge.href}>
            <span className="dot" aria-hidden="true" />
            {hero.badge.label}
            <span aria-hidden="true">→</span>
          </a>
        </Reveal>
        <BlurWords as="h1" text={hero.headline} className="display xl" now delay={0.2} />
        <Reveal now delay={0.9} className="hero-ctas">
          <a className="btn lg" href={CONTACT_HREF}>
            {hero.primary}
          </a>
          <a className="btn lg glass" href="#reel">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
            </svg>
            {hero.secondary}
          </a>
        </Reveal>
      </div>

      <Reveal now delay={1.2} className="hero-stats">
        <dl>
          {stats.map((s, i) => (
            <div key={s.label}>
              <dd>
                <Counter value={s.value} delay={1.3 + i * 0.1} />
              </dd>
              <dt>{s.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
