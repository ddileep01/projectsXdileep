import Image from "next/image";
import { Reveal } from "./motion";
import { work } from "@/lib/content";

export default function Work() {
  return (
    <section id="work" className="section work">
      <Reveal className="work-card">
        <div className="work-media">
          {work.image ? (
            <Image
              src={work.image}
              alt={work.imageAlt}
              fill
              sizes="(min-width: 768px) 620px, 100vw"
              className="cover"
              unoptimized={work.image.endsWith(".svg")} // SVGs are served as-is, keeping their animation
            />
          ) : (
            <div className="placeholder">
              <span>Featured image</span>
            </div>
          )}
        </div>
        <div className="work-text">
          <div>
            <p className="eyebrow">{work.eyebrow}</p>
            <h2 className="display md">
              {work.title[0]}
              <br />
              {work.title[1]}
            </h2>
            <p className="muted">{work.body}</p>
          </div>
          <div>
            <dl className="facts">
              {work.facts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
            <a className="btn lg block" href={work.cta.href}>
              {work.cta.label} <span aria-hidden="true">→</span>
            </a>
            <a className="sublink" href={work.secondary.href}>
              {work.secondary.label}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
