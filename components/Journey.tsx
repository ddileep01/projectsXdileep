import Link from "next/link";
import { Reveal } from "./motion";
import { journey } from "@/lib/content";

/** Education and work as a simple timeline. */
export default function Journey() {
  return (
    <section id="journey" className="section journey">
      <div className="journey-inner">
        <Reveal className="journey-head">
          <p className="eyebrow">{journey.eyebrow}</p>
          <h2 className="display sm">{journey.title}</h2>
          {journey.resume && (
            <a className="btn sm" href={journey.resume} download>
              {journey.resumeLabel} <span aria-hidden="true">↓</span>
            </a>
          )}
        </Reveal>

        <ol className="timeline">
          {journey.items.map((it, i) => (
            <li key={it.title}>
              <Reveal className="step" delay={i * 0.06}>
                <p className="when">{it.when}</p>
                <div className="what">
                  <h3>{it.title}</h3>
                  {it.place && <p className="place">{it.place}</p>}
                  <p className="muted">{it.body}</p>
                  {"link" in it && it.link && (
                    <Link className="step-link" href={it.link.href}>
                      {it.link.label} <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
