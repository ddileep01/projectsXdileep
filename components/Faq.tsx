"use client";

import { useState } from "react";
import { Reveal } from "./motion";
import { faq } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section faq">
      <Reveal>
        <h2 className="display sm center">{faq.title}</h2>
        <div className="accordion">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`item ${isOpen ? "open" : ""}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="q">{item.q}</span>
                    <span className="plus" aria-hidden="true" />
                  </button>
                </h3>
                <div className="answer" id={`faq-${i}`} role="region" inert={!isOpen}>
                  <div>
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
