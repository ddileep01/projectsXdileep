import { Reveal } from "./motion";
import { CONTACT_HREF, closing, footer } from "@/lib/content";
import { getGitHubStats } from "@/lib/github";

export default async function Closing() {
  const gh = await getGitHubStats();

  return (
    <>
      <section className="closing center">
        <Reveal>
          <h2 className="display md">
            {closing.title[0]}
            <br />
            {closing.title[1]}
          </h2>
          <div className="closing-ctas">
            <a className="btn lg" href={CONTACT_HREF}>
              {closing.cta}
            </a>
            <a className="btn lg glass" href={closing.secondary.href}>
              {closing.secondary.label}
            </a>
          </div>
        </Reveal>
      </section>
      <footer className="footer">
        <span>{footer.left}</span>
        <span>
          <a href={footer.middle.href} className="strong">
            {footer.middle.label}
          </a>
        </span>
        <a href={footer.right.href} className="gh-live">
          {gh && <span className="pulse" aria-hidden="true" />}
          {gh ? `${footer.right.label} · ${gh.activeDays} active days this year` : footer.right.label}
        </a>
      </footer>
    </>
  );
}
