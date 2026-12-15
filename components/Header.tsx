import { CONTACT_HREF, nav } from "@/lib/content";

export default function Header() {
  return (
    <header className="header">
      <a className="logo" href="#top">
        {nav.logo}
      </a>
      <nav>
        {nav.links.map((l) => (
          <a key={l.href} className="navlink" href={l.href}>
            {l.label}
          </a>
        ))}
        <a className="btn sm" href={CONTACT_HREF}>
          {nav.cta}
        </a>
      </nav>
    </header>
  );
}
