import TorchTitle from "./TorchTitle";
import InviteCards from "./InviteCards";
import { RevealHeading } from "./Words";

export default function Animate() {
  return (
    <section className="b" id="animate">
      <div className="in">
        <div className="two end">
          <RevealHeading>Stories that hold your eye</RevealHeading>
          <p className="lead">Film and motion graphics, from a horror short to a wedding invite on a phone.</p>
        </div>

        <TorchTitle />
        <div className="cap">
          <h3>Mithra</h3>
          <p>A horror short film made with my team. Move across the title to light it up.</p>
          <p>Screened at the Seeneemaa Spot Halloween horror fest in Hyderabad, October 2026.</p>
        </div>

        <InviteCards />
      </div>
    </section>
  );
}
