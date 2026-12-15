import TrainWindow from "./TrainWindow";
import DosaPlate from "./DosaPlate";
import { RevealHeading } from "./Words";

const OTHER_PAGES = [
  ["projects_dileep", "Code, interfaces and data science work"],
  ["fx_bazaar", "New invitation videos from my e-invite business"],
];

export default function Vlogs() {
  return (
    <section className="b" id="vlogs">
      <div className="in">
        <div className="two end">
          <RevealHeading>What I make after work</RevealHeading>
          <p className="lead">Four Instagram pages I run for fun and as side hustles, from travel edits to food vlogs.</p>
        </div>

        <div className="pg">
          <TrainWindow />
          <DosaPlate />
        </div>

        <div className="al">
          {OTHER_PAGES.map(([handle, about]) => (
            <a key={handle} href={`https://www.instagram.com/${handle}/`}>
              <b>{handle}</b>
              <span>{about}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
