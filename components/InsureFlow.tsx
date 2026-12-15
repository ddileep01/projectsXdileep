"use client";

import { useState } from "react";

const STEPS = [
  ["Lead", "A new enquiry arrives and gets an owner."],
  ["Customer", "Their details are saved once, for every later step."],
  ["Quote", "Plans from different insurers, side by side."],
  ["Policy", "The chosen plan becomes a live policy."],
  ["Premium", "Instalments are tracked, so renewals are not missed."],
  ["Claim", "A claim is raised with the full history attached."],
];

export default function InsureFlow() {
  const [step, setStep] = useState(0);
  return (
    <div>
      <div id="scr" aria-live="polite">
        <p>{STEPS[step][1]}</p>
        <div className="bar">
          <i style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
        </div>
      </div>
      <div className="flow">
        {STEPS.map(([label], i) => (
          <button key={label} className={i === step ? "on" : undefined} aria-pressed={i === step} onClick={() => setStep(i)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
