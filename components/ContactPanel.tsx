"use client";

import { useState } from "react";
import { CONTACT_HREF, closing } from "@/lib/content";

/** Pick a topic, add a line, and the visitor's email app opens with everything filled in. */
export default function ContactPanel() {
  const [topic, setTopic] = useState(0);
  const [message, setMessage] = useState("");
  const t = closing.topics[topic];
  const external = "href" in t ? t.href : undefined;

  const mailto = `${CONTACT_HREF}?subject=${encodeURIComponent(`${t.label}: enquiry from your portfolio`)}&body=${encodeURIComponent(
    message.trim() ? `${message.trim()}\n\n` : "",
  )}`;

  return (
    <div className="contact">
      <fieldset className="topics">
        <legend className="sr-only">What do you need?</legend>
        {closing.topics.map((x, i) => (
          <label key={x.label} className={i === topic ? "on" : ""}>
            <input type="radio" name="topic" checked={i === topic} onChange={() => setTopic(i)} />
            {x.label}
          </label>
        ))}
      </fieldset>

      {external ? (
        <div className="contact-body">
          <p className="muted">{"note" in t ? t.note : ""}</p>
          <a className="btn lg" href={external}>
            {closing.orderLabel} <span aria-hidden="true">→</span>
          </a>
        </div>
      ) : (
        <div className="contact-body">
          <label className="sr-only" htmlFor="contact-message">
            Your message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={closing.placeholder}
          />
          <a className="btn lg" href={mailto}>
            {closing.send} <span aria-hidden="true">→</span>
          </a>
          <p className="after">{closing.after}</p>
        </div>
      )}
    </div>
  );
}
