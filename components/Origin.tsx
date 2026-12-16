import Image from "next/image";
import { Reveal } from "./motion";
import { origin } from "@/lib/content";

/** A small side note: the college studio, then and now. */
export default function Origin() {
  return (
    <section id="story" className="section origin">
      <Reveal className="origin-card">
        <div className="origin-text">
          <p className="eyebrow">{origin.eyebrow}</p>
          <h2 className="display sm">{origin.title}</h2>
          <p className="muted">{origin.body}</p>
          <ul className="chips">
            {origin.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>

        <div className="origin-logos">
          {[origin.then, origin.now].map((e, i) => (
            <figure key={e.name} className={`origin-logo ${i === 0 ? "then" : "now"}`}>
              <div className="tile">
                <Image src={e.logo} alt={`${e.name} logo`} width={e.width} height={e.height} sizes="160px" />
              </div>
              <figcaption>
                <span>{e.label}</span> {e.name}
              </figcaption>
            </figure>
          ))}
          <span className="origin-arrow" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
