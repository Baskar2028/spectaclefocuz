import React, { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { faq } from "./content";
import { whatsapp, contacts } from "./studio";
const answers = {
  greeting:
    "Hello! What are you planning? I can help with photography, films and packages.",
  delivery: faq[3][1],
  travel: faq[4][1],
  services: faq[0][1],
  style:
    "We combine candid coverage with gently directed portraits, using natural light and close details.",
  event: faq[0][1],
  package: faq[1][1] + " Only the studio can confirm prices.",
  availability:
    "Only the studio can confirm a date. Please include your venue and preferred dates in your enquiry.",
  film: "You can watch wedding, pre-wedding and post-wedding films in Wedding Films. For coverage, tell the studio which rituals or speeches you want recorded.",
  contact: contacts.length
    ? "You can reach the studio via " +
      contacts.map(([label]) => label).join(", ") +
      "."
    : "Direct studio enquiries are currently unavailable.",
  other:
    "I can help with photography services, style, films and packages. The studio handles specific requests.",
};
function offline(q) {
  const topic = Object.entries({
    greeting: /^(hi|hey|hello|vanakkam)[!. ]*$/i,
    travel: /travel|destination/i,
    delivery: /deliver|how long|timeline/i,
    availability: /available|availability|date|book|reserve/i,
    package: /pric|cost|package|rate|quote|how much|budget/i,
    contact: /contact|phone|email|whatsapp/i,
    style: /style|candid/i,
    film: /video|film/i,
    event: /event|coverage/i,
    services: /service|photo|wedding|baby|product|maternity|engagement/i,
  }).find(([, pattern]) => pattern.test(q));
  return answers[topic?.[0] || "other"];
}
async function request(question) {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal: AbortSignal.timeout(950),
    });
    if (res.ok) {
      const { topic } = await res.json();
      if (Object.hasOwn(answers, topic)) {
        const local = offline(question);
        return local === answers.other ? answers[topic] : local;
      }
    }
  } catch {}
  return offline(question);
}
export default function Assistant({ hidden, open, set }) {
  const [messages, update] = useState([]),
    [status, show] = useState("");
  const busy = useRef(false),
    log = useRef();
  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, status, open, hidden]);
  async function ask(e) {
    e.preventDefault();
    const input = e.currentTarget.elements.question;
    const q = input.value.trim();
    if (!q || busy.current) return;
    busy.current = true;
    input.value = "";
    update((m) => [...m, q]);
    show("Thinking");
    const answer = await request(q);
    update((m) => [...m, answer]);
    busy.current = false;
    show("");
  }
  if (hidden) return null;
  return (
    <aside
      className="assistant"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      {open ? (
        <section className="chat" aria-label="Photography Assistant">
          <div className="between">
            <h2>Photography Assistant</h2>
            <button onClick={() => set(false)} aria-label="Close assistant">
              <X size={19} />
            </button>
          </div>
          <div className="log" role="log" ref={log}>
            <p>What would you like to know about our photography?</p>
            {messages.map((m, i) => (
              <div key={i}>
                <p className={i % 2 ? "" : "mine"}>{m}</p>
                {i % 2 === 1 && (
                  <Link to="/services" onClick={() => set(false)}>
                    Services
                  </Link>
                )}{" "}
                {i % 2 === 1 &&
                  (whatsapp ? (
                    <a href={whatsapp}>WhatsApp</a>
                  ) : (
                    <Link to="/contact" onClick={() => set(false)}>
                      Contact
                    </Link>
                  ))}
              </div>
            ))}
            {status && (
              <p role="status">
                {status}
                <span> •••</span>
              </p>
            )}
          </div>
          <form onSubmit={ask}>
            <input
              name="question"
              autoFocus
              required
              maxLength={500}
              aria-label="Message"
              placeholder="Ask a question…"
            />
            <button aria-label="Send message" disabled={!!status}>
              <Send size={18} />
            </button>
          </form>
        </section>
      ) : (
        <>
          {whatsapp && (
            <a
              className="bubble wa"
              href={whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </a>
          )}
          <button
            className="bubble"
            aria-label="Photography Assistant"
            onClick={() => set(true)}
          >
            <MessageCircle size={22} />
          </button>
        </>
      )}
    </aside>
  );
}

export function WhatsAppIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        d="M7 20.1 2 22l1.5-5A10 10 0 1 1 7 20.1Z"
      />
      <path d="M8 6.6q.8-.3 1.1.4l1.1 2.5q.2.5-1 1.6a9 9 0 0 0 4 3.7l1.3-1.5q.2-.3.7-.1l2.5 1.2q.6.3.1 1.5c-1.6 3.9-9.3-.4-11-5.3Q6 8 8 6.6" />
    </svg>
  );
}
