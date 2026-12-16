import { Reveal } from "./motion";
import ContactPanel from "./ContactPanel";
import { CONTACT_HREF, PERSONAL_IG, closing, footer } from "@/lib/content";
import { getGitHubStats } from "@/lib/github";

export default async function Closing() {
  const gh = await getGitHubStats();
  const email = CONTACT_HREF.replace("mailto:", "");

  return (
    <>
      <section id="contact" className="section closing center">
        <Reveal>
          <h2 className="display md">
            {closing.title[0]}
            <br />
            {closing.title[1]}
          </h2>
          <p className="sub">{closing.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactPanel />
          <p className="direct">
            {closing.direct}: <a href={CONTACT_HREF}>{email}</a>, {closing.dm.before}{" "}
            <a href={PERSONAL_IG.href} target="_blank" rel="noopener noreferrer" className="ig-link">
              {closing.dm.label}
            </a>
          </p>
        </Reveal>
      </section>
      <footer className="footer">
        <span>{footer.left}</span>
        <span className="footer-ig">
          {footer.middle.map((m) => (
            <a key={m.href} href={m.href} className="strong" target="_blank" rel="noopener noreferrer">
              {m.label}
            </a>
          ))}
        </span>
        <a href={footer.right.href} className="gh-live">
          {gh && <span className="pulse" aria-hidden="true" />}
          {gh ? `${footer.right.label} · ${gh.activeDays} active days this year` : footer.right.label}
        </a>
      </footer>
    </>
  );
}
