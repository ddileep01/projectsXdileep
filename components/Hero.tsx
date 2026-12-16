import Link from "next/link";
import { BlurWords, Reveal } from "./motion";
import { hero } from "@/lib/content";

export default function Hero() {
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
        <Reveal now delay={0.6}>
          <p className="hero-tagline">{hero.tagline}</p>
          <ul className="hero-roles" aria-label="What I do">
            {hero.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal now delay={0.9} className="hero-ctas">
          <a className="btn lg" href={hero.primary.href}>
            {hero.primary.label}
          </a>
          <a className="btn lg glass" href={hero.secondary.href}>
            {hero.secondary.label}
          </a>
        </Reveal>
      </div>

      <Reveal now delay={1.2} className="hero-now">
        <ul aria-label="Right now">
          {hero.now.map((n) => (
            <li key={n.label}>
              <Link href={n.href}>
                <span className="k">{n.label}</span>
                <span className="v">
                  {n.value} <span className="arrow" aria-hidden="true">→</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
