import { BlurWords, Reveal } from "./motion";
import { statement } from "@/lib/content";

export default function Statement() {
  return (
    <section className="section statement center">
      <BlurWords text={statement.title} className="display md narrow" />
      <Reveal className="body-copy">
        <p>{statement.body}</p>
      </Reveal>
    </section>
  );
}
