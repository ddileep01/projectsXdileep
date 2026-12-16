import Image from "next/image";
import { Reveal } from "./motion";
import { dayJob } from "@/lib/content";

/** A quiet mention of the products I work on full-time. */
export default function DayJob() {
  return (
    <section id="day-job" className="section dayjob">
      <div className="dayjob-inner">
        <Reveal className="dayjob-head">
          <p className="eyebrow">{dayJob.eyebrow}</p>
          <h2 className="display sm">{dayJob.title}</h2>
          <p className="muted">{dayJob.intro}</p>
        </Reveal>

        <div className="dayjob-grid">
          {dayJob.items.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="dayjob-card">
              <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ "--accent": p.accent } as React.CSSProperties}>
                <div className="brand">
                  <Image src={p.logo} alt="" width={44} height={44} unoptimized />
                  <div>
                    <h3>{p.name}</h3>
                    <p className="kind">{p.kind}</p>
                  </div>
                </div>
                <p className="muted">{p.body}</p>
                <div className="foot">
                  <span>{dayJob.role}</span>
                  <span className="go">
                    {dayJob.visit} <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
