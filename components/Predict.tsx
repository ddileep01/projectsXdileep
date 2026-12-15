import DriftChart from "./DriftChart";
import { RevealHeading } from "./Words";

const FACTS = [
  ["It watches itself", "When new readings stop looking like the training data, the system raises a flag."],
  ["It fits the person", "Predictions adjust to different groups of people, not one average patient."],
  ["It admits doubt", "Each risk score comes with how sure the model is, on a live dashboard."],
  ["What I work with", "Python, machine learning, Spark and Kafka pipelines, on AWS, GCP and Azure."],
];

export default function Predict() {
  return (
    <section className="b" id="predict">
      <div className="in">
        <div className="two end">
          <RevealHeading>Spotting chronic disease risk early</RevealHeading>
          <p className="lead">
            My M.Tech dissertation estimates risk from wearable oxygen and blood pressure readings, without a needle.
          </p>
        </div>
        <DriftChart />
        <div className="facts">
          {FACTS.map(([h, p]) => (
            <div key={h}>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
