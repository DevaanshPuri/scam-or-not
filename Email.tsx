import { useState } from "react";
import {
  Star,
  Reply,
  MoreVertical,
  Paperclip,
  ChevronDown,
  Archive,
  Trash2,
  Mail,
  ArrowLeft,
} from "lucide-react";
import type { Mail as Message } from "./bank";
const colors = ["#305bbb", "#097265", "#8f3765", "#6543bc", "#a24c12"];
export function Email({
  m,
  side,
  reveal,
  pick,
  chosen,
}: {
  m: Message;
  side: string;
  reveal: boolean;
  pick: () => void;
  chosen: boolean;
}) {
  const [active, set] = useState(0);
  const tone = colors[m.brand.charCodeAt(1) % 5];
  const mark = (i: number, text: string) =>
    reveal ? (
      <button
        className={"annotation " + (active === i ? "focus" : "")}
        onClick={() => set(i)}
      >
        {text} <b>{i + 1}</b>
      </button>
    ) : (
      <span>{text}</span>
    );
  return (
    <article
      translate="no"
      onClickCapture={(event) => {
        // All email addresses and URLs are educational examples. Prevent
        // navigation even if a mobile browser automatically creates a link.
        if (
          event.target instanceof Element &&
          event.target.closest("a")
        ) {
          event.preventDefault();
        }
      }}
      style={{ "--brand": tone } as React.CSSProperties}
      className={"email " + (reveal ? (m.scam ? "bad" : "good") : "ready")}
    >
      <header className="flex items-center justify-between">
        <strong>Email {side}</strong>
        {chosen && <small>Your pick</small>}
        <b>{reveal ? (m.scam ? "Scam" : "Legitimate") : "Select " + side}</b>
      </header>
      <div className="client">
        <div className="toolbar flex gap-4 items-center">
          <ArrowLeft />
          <Archive className="ml-auto" />
          <Trash2 />
          <Mail />
          <MoreVertical />
        </div>
        <div className="mailhead">
          <h3>
            {m.subject} <small>Inbox</small>
          </h3>
          <div className="flex gap-2 items-start">
            <span className="avatar">{m.brand[0]}</span>
            <div className="grow min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <strong>{m.brand}</strong>
                <small className="ml-auto">
                  Dec 15, {10 + (m.id % 3)}:{String(11 + ((m.id * 13) % 48))} {m.id % 3 === 2 ? "PM" : "AM"}
                </small>
                <Star size={15} />
                <Reply size={16} />
              </div>
              <div className="address">
                {mark(0, m.sender)}
                <br />
                to me (<span>alex@example.com</span>){" "}
                <ChevronDown className="inline" size={13} />
              </div>
            </div>
          </div>
        </div>
        <section
          className={
            "letter " + (m.brand === "Northline Studio" ? "plain" : "")
          }
        >
          <div className="wordmark">{m.brand}</div>
          <p>Hi Alex,</p>
          <p>{m.body}</p>
          <p>{mark(1, m.request)}</p>
          <span className="cta">{m.label}</span>
          <div className="url">{mark(2, m.url)}</div>
          <p>
            Regards,
            <br />
            {m.brand} Team
          </p>
          {m.file && (
            <div className="attachment">
              <Paperclip size={15} />
              {m.file}
            </div>
          )}
          <small>{m.brand} · Sent to <span>alex@example.com</span></small>
        </section>
      </div>
      {!reveal ? (
        <button
          className="overlay"
          aria-label={"Choose Email " + side + " as the scam"}
          onClick={pick}
        />
      ) : (
        <aside>
          <h3>{m.scam ? "Warning signs" : "Why it looks legitimate"}</h3>
          {m.clues.map((c, i) => (
            <button
              key={i}
              className={active === i ? "selected" : ""}
              onClick={() => set(i)}
            >
              <b>{i + 1}</b>
              {c}
            </button>
          ))}
          <p>
            <strong>Safe move</strong> {m.action}
          </p>
        </aside>
      )}
    </article>
  );
}
