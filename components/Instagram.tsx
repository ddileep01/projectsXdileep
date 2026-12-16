import { Reveal } from "./motion";
import { instagram } from "@/lib/content";

/** Instagram accounts as story-style circles. The personal one gets a slowly turning gradient ring. */
export default function Instagram() {
  return (
    <section id="instagram" className="section insta center">
      <Reveal>
        <p className="eyebrow">{instagram.eyebrow}</p>
        <h2 className="display sm">{instagram.title}</h2>
        <p className="sub">{instagram.intro}</p>
      </Reveal>
      <ul className="stories">
        {instagram.accounts.map((a, i) => (
          <li key={a.handle}>
            <Reveal delay={i * 0.08}>
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`story ${"personal" in a && a.personal ? "personal" : ""}`}
              >
                <span className="ring" aria-hidden="true">
                  <span className="face">{a.mark}</span>
                </span>
                {"personal" in a && a.personal && <span className="tag">{instagram.personalTag}</span>}
                <span className="handle">@{a.handle}</span>
                <span className="note">{a.note}</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
