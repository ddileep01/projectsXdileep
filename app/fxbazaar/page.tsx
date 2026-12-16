import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import Work from "@/components/Work";
import { Reveal } from "@/components/motion";
import { pages } from "@/lib/content";

export const metadata: Metadata = { title: pages.fxbazaar.title, description: pages.fxbazaar.intro };

export default function FxBazaarPage() {
  return (
    <>
      <PageIntro {...pages.fxbazaar} />
      <Work />
      <section className="section steps-section" aria-label="How ordering works">
        <ol className="steps">
          {pages.fxbazaar.steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <p className="num">{String(i + 1).padStart(2, "0")}</p>
                <h3>{s.title}</h3>
                <p className="muted">{s.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
