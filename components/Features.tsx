import { Reveal } from "./motion";
import { features } from "@/lib/content";

export default function Features() {
  return (
    <section id="crafts" className="section features">
      <Reveal>
        <h2 className="display sm center">{features.title}</h2>
        <div className="feature-grid">
          {features.items.map((f, i) => (
            <Reveal key={f.title} className="feature" delay={i * 0.1}>
              <p className="num">{String(i + 1).padStart(2, "0")}</p>
              <h3>{f.title}</h3>
              <p className="muted">{f.body}</p>
              <a className="feature-link" href={f.link.href}>
                {f.link.label} <span aria-hidden="true">→</span>
              </a>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
