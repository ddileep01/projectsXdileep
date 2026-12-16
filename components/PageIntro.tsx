import { BlurWords, Reveal } from "./motion";

/** The heading block at the top of each inner page. */
export default function PageIntro({ eyebrow, heading, intro }: { eyebrow: string; heading: string; intro: string }) {
  return (
    <section className="section page-intro center">
      <Reveal now>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <BlurWords as="h1" text={heading} className="display lg narrow" now delay={0.1} />
      <Reveal now delay={0.4}>
        <p className="sub">{intro}</p>
      </Reveal>
    </section>
  );
}
