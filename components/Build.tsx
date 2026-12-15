import Petals from "./Petals";
import InsureFlow from "./InsureFlow";
import GitHubYear from "./GitHubYear";
import { RevealHeading } from "./Words";

const REELS: [bg: string, fg: string, n: number][] = [
  ["#f3b33d", "#5b1226", 10],
  ["#ffd9e2", "#c2325a", 8],
  ["#17463f", "#f3b33d", 12],
  ["#ffe9d6", "#d9622b", 6],
];

export default function Build() {
  return (
    <section className="b" id="build">
      <div className="in">
        <div className="two end">
          <RevealHeading>From first idea to working product</RevealHeading>
          <p className="lead">
            I design products and I code them. By day I do it with{" "}
            <a href="https://www.innoworks.tech/">a software and AI team</a>. After hours, I do it for my own
            business.
          </p>
        </div>

        <div className="feature">
          <div className="win">
            <div aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="fx">
              <strong>Moments, beautifully told.</strong>
              <div className="reels" aria-hidden="true">
                {REELS.map(([bg, fg, n]) => (
                  <svg key={bg} viewBox="0 0 90 150">
                    <rect width="90" height="150" fill={bg} />
                    <Petals x={45} y={58} r={36} n={n} color={fg} />
                    <circle cx="45" cy="58" r="8" fill={bg} />
                    <path d="M22 112H68M30 124H60" stroke={fg} strokeWidth="4" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <div className="cap">
            <h3>FXBazaar</h3>
            <p>
              Ordering a custom invitation video usually means a long back and forth. Here people pick a template,
              send their details and get the finished film.
            </p>
            <p>
              It is my own e-invitation business. I designed and coded the site, and I make the templates and every
              edit. <a href="https://fx-bazaar.vercel.app/">Visit FXBazaar</a>
            </p>
          </div>
        </div>

        <div className="two">
          <div>
            <h3>InsureXpress</h3>
            <p className="desc">
              Insurance brokers handle many steps between a first enquiry and a paid claim. This platform keeps them
              in one place for the broker&apos;s team. I build features, fix bugs, retest them, and work on its help
              agent.
            </p>
            <p className="note">Select a step to follow one policy. The screen is redrawn, with no client data.</p>
          </div>
          <InsureFlow />
        </div>

        <GitHubYear />
      </div>
    </section>
  );
}
