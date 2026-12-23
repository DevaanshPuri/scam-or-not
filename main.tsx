import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ScanEye,
  Volume2,
  VolumeX,
  CircleHelp,
  Trophy,
  Play,
  Layers,
  Clock3,
  MailSearch,
  Flame,
  ArrowRight,
  X,
  ChevronRight,
  ArrowLeft,
  Timer,
  CheckCircle2,
  AlertTriangle,
  SignalLow,
  SignalMedium,
  Signal,
  RotateCcw,
} from "lucide-react";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import art from "./detective.svg";
import { bank, levels } from "./bank";
import { start, stats, read, save, type Game } from "./game";
import { Email } from "./Email";

let audio: AudioContext | undefined;
function beep(freq = 480) {
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.frequency.value = freq;
    o.connect(g).connect(audio.destination);
    g.gain.value = 0.055;
    g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.24);
    o.start();
    o.stop(audio.currentTime + 0.25);
  } catch {}
}
function App() {
  const [game, update] = useState<Game | null>(() => read("game", null));
  const latestGame = useRef(game);
  const [screen, go] = useState("home");
  const [help, show] = useState(false);
  const [sound, mute] = useState(() => read("audio", true));
  const [best, record] = useState(() => read("best", 0));
  const [timed, toggle] = useState(false);
  const [review, inspect] = useState<number | null>(null);
  const g = game!;
  const index = review ?? g?.round;
  const pair = g?.pairs[index];
  const answer = g?.answers[index];
  const reveal = answer !== undefined;
  const score = g && stats(g);
  const playing = screen === "play";
  const result = playing && !pair;
  // Mount a fresh round view after a choice. Browsers may rewrite text nodes
  // (for example, through page translation) while an email is visible.
  const screenKey = playing
    ? `play-${index}-${reveal ? "reveal" : "question"}`
    : screen;
  const nextLabel =
    review !== null
      ? "Back to results"
      : index === 9
        ? "See results"
        : "Next Round";
  function change(next: Game) {
    latestGame.current = next;
    update(next);
    save("game", next);
    if (next.answers.length === 10) {
      const high = Math.max(best, stats(next).points);
      record(high);
      save("best", high);
    }
  }
  function choose(id: number) {
    const current = latestGame.current;
    if (
      !current ||
      review !== null ||
      current.answers[current.round] !== undefined ||
      (id !== -1 && !current.pairs[current.round]?.includes(id))
    ) {
      return;
    }
    if (sound) beep(bank[id]?.scam ? 880 : 180);
    change({ ...current, answers: [...current.answers, id] });
  }
  function advance() {
    if (review !== null) {
      if (sound) beep();
      inspect(null);
      return;
    }
    const current = latestGame.current;
    if (!current || current.answers[current.round] === undefined) return;
    if (sound) beep();
    change({ ...current, round: current.round + 1, seconds: 30 });
  }
  function navigate(to: string) {
    if (sound) beep();
    inspect(null);
    go(to);
  }
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    // Mobile browsers can restore scroll after replacing a long email with
    // its annotated version. Recheck once after the new layout is committed.
    const frame = requestAnimationFrame(() => {
      if (window.scrollY > 0 || window.scrollX > 0) window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [screen, index, reveal]);
  useEffect(() => {
    if (!playing || !pair || reveal || !g.timed || help) return;
    const timer = setTimeout(() => {
      const current = latestGame.current;
      if (
        !current ||
        current.round !== index ||
        current.answers[index] !== undefined
      ) {
        return;
      }
      if (current.seconds <= 1) choose(-1);
      else change({ ...current, seconds: current.seconds - 1 });
    }, 1000);
    return () => clearTimeout(timer);
  });
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") show(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  const rating =
    score &&
    ["Scam Rookie", "Suspicion Detector", "Inbox Detective", "Human Firewall"][
      score.correct === 10
        ? 3
        : score.correct >= 7
          ? 2
          : score.correct >= 4
            ? 1
            : 0
    ];
  const resume = game && g.round < 10;
  return (
    <>
      <nav>
        <div className="wrap flex items-center justify-between">
          <button className="logo" onClick={() => navigate("home")}>
            <ScanEye />
            SCAM OR NOT<span>?</span>
          </button>
          <div className="flex items-center gap-5">
            <button className="help" onClick={() => show(true)}>
              <CircleHelp size={18} />
              How to play
            </button>
            <button
              className="sound"
              aria-label={sound ? "Mute sound" : "Enable sound"}
              onClick={() => {
                mute(!sound);
                save("audio", !sound);
                if (!sound) beep();
              }}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
          </div>
        </div>
      </nav>
      <main className={`wrap screen-${screen}`} key={screenKey}>
        {screen === "home" && (
          <div className="landing">
            <div className="hero">
              <div className="intro">
                <div className="eyebrow">
                  <i />
                  Phishing detection game
                </div>
                <h1>
                  SCAM
                  <br />
                  <span>OR NOT?</span>
                </h1>
                <p>Can you spot the scam before it spots you?</p>
                <div className="flex items-center gap-7 flex-wrap">
                  <button
                    className="primary play"
                    onClick={() => navigate(resume ? "play" : "level")}
                  >
                    <Play fill="currentColor" size={21} />
                    {resume ? "Resume" : "Play Game"}
                  </button>
                  <div className="best">
                    <Trophy />
                    <div>
                      <small>Personal best</small>
                      <strong>{best.toLocaleString()} pts</strong>
                    </div>
                  </div>
                </div>
                {resume && (
                  <button className="restart" onClick={() => navigate("level")}>
                    Start a new game
                  </button>
                )}
              </div>
              <div className="art">
                <img
                  src={art}
                  alt="A hooded scammer peering out of a green envelope"
                />
              </div>
            </div>
            <div className="facts">
              {[Layers, MailSearch, Clock3].map((Icon, i) => (
                <div key={i}>
                  <Icon />
                  <div>
                    <strong>
                      {["10 rounds", "2 emails per round", "~5 minutes"][i]}
                    </strong>
                    <p>
                      {
                        [
                          "Test your instincts",
                          "Find the scam",
                          "Quick to play",
                        ][i]
                      }
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        {screen === "level" && (
          <section className="narrow">
            <button className="back" onClick={() => navigate("home")}>
              <ArrowLeft size={17} /> Back
            </button>
            <h2>Choose difficulty</h2>
            {resume && <p>Choosing a level replaces your saved game.</p>}
            {levels.map((level, i) => {
              const Icon = [SignalLow, SignalMedium, Signal][i];
              return (
                <button
                  className="option"
                  key={level}
                  onClick={() => {
                    change(start(level, timed));
                    navigate("play");
                  }}
                >
                  <Icon />
                  <div>
                    <strong>{level}</strong>
                    <p>
                      {
                        [
                          "Big promises, typos and pressure tactics.",
                          "Convincing senders and unexpected files.",
                          "Lookalike addresses and subtle requests.",
                        ][i]
                      }
                    </p>
                  </div>
                  <ChevronRight className="ml-auto" />
                </button>
              );
            })}
            <button
              className="option timer"
              role="switch"
              aria-checked={timed}
              onClick={() => toggle(!timed)}
            >
              <Timer />
              30 seconds per round{" "}
              <span className="ml-auto">{timed ? "ON" : "OFF"}</span>
            </button>
          </section>
        )}
        {playing && pair && (
          <>
            <div className="status">
              <button
                onClick={() => navigate("home")}
                aria-label="Save and exit"
              >
                <ArrowLeft />
              </button>
              <span>
                {review !== null ? "Review" : "Round"} {index + 1}/10
              </span>
              <small>{g.level}</small>
              <span className="ml-auto">
                <Trophy />
                {score.points} pts
              </span>
              <span>
                <Flame />
                {score.streak}
              </span>
              {g.timed && !reveal && (
                <span>
                  <Timer />
                  {g.seconds}s
                </span>
              )}
            </div>
            <div className="progress">
              {g.pairs.map((_, i) => (
                <i
                  key={i}
                  className={
                    i < g.answers.length
                      ? bank[g.answers[i]]?.scam
                        ? "yes"
                        : "no"
                      : i === index
                        ? "now"
                        : ""
                  }
                />
              ))}
            </div>
            {!reveal ? (
              <div className="prompt">
                <h2>Which email is the scam?</h2>
                <p>
                  Select the suspicious email. All links and files are
                  simulated.
                </p>
              </div>
            ) : (
              <div className="feedback" role="status">
                <div>
                  <h2 className={bank[answer]?.scam ? "green" : "red"}>
                    {bank[answer]?.scam ? (
                      <>
                        <CheckCircle2 />
                        Correct! +{score.gain} pts
                      </>
                    ) : (
                      <>
                        <AlertTriangle />
                        {answer === -1 ? "Time’s up!" : "Not quite!"}
                      </>
                    )}
                  </h2>
                  <p>
                    Email {bank[pair[0]].scam ? "A" : "B"} is the scam. Explore
                    the numbered clues below.
                  </p>
                </div>
                <button className="primary desktop-next" onClick={advance}>
                  {nextLabel}
                  <ArrowRight />
                </button>
              </div>
            )}
            <div className="game-mail-grid grid md:grid-cols-2 gap-5 pb-12 items-start">
              {pair.map((id, i) => (
                <Email
                  key={id}
                  side={i ? "B" : "A"}
                  m={bank[id]}
                  reveal={reveal}
                  chosen={answer === id}
                  pick={() => choose(id)}
                />
              ))}
            </div>
          </>
        )}
        {result && (
          <section className="narrow results">
            <Trophy className="mx-auto green" size={42} />
            <h2>{rating}</h2>
            <strong className="green text-3xl">
              {score.correct}/10 · {score.correct * 10}% accuracy
            </strong>
            <p>
              {score.points} points earned · Personal best {best}
            </p>
            <div className="summary">
              {score.correct} scams and {score.correct} legitimate emails
              correctly identified by pairing.
            </div>
            <button
              className="primary mx-auto"
              onClick={() => navigate("level")}
            >
              <RotateCcw />
              Play Again
            </button>
            {score.misses.length ? (
              <Mistakes g={g} misses={score.misses} inspect={inspect} />
            ) : (
              <p>
                Perfect run! Keep checking unexpected requests through a trusted
                app or phone number.
              </p>
            )}
          </section>
        )}
      </main>
      {playing && pair && (
        <div className="mobilepick">
          {reveal ? (
            <button className="primary mobile-next" onClick={advance}>
              {nextLabel}
              <ArrowRight />
            </button>
          ) : (
            pair.map((id, i) => (
              <button key={id} onClick={() => choose(id)}>
                Choose {i ? "B" : "A"}
              </button>
            ))
          )}
        </div>
      )}
      {help && (
        <dialog
          ref={(d) => {
            if (d && !d.open) d.showModal();
          }}
          onCancel={() => show(false)}
        >
          <button
            className="float-right"
            aria-label="Close"
            onClick={() => show(false)}
          >
            <X />
          </button>
          <h2>How to play</h2>
          <p>
            Compare two emails each round. One is a scam. Tap anywhere on the
            suspicious email to choose it.
          </p>
          <p>
            Read past the display name. Compare the sender with the address
            below the button. In this game, each company uses its name without
            spaces followed by .example.com.
          </p>
          <p>
            Check what they want you to do. Even a familiar sender can make a
            dangerous request. Nothing in the emails opens or downloads.
          </p>
          <p>
            Earn 100 points per correct choice, plus 25 for each previous
            correct answer in your current streak. A miss or timeout resets the
            streak. Review the numbered clues after each choice.
          </p>
          <button className="primary" onClick={() => show(false)}>
            Got it
          </button>
        </dialog>
      )}
    </>
  );
}
function Mistakes({
  g,
  misses,
  inspect,
}: {
  g: Game;
  misses: number[];
  inspect: (n: number) => void;
}) {
  const missed = misses.map((i) => ({
    i,
    m: bank[g.pairs[i].find((id) => bank[id].scam)!],
  }));
  const counts = new Map<string, number>();
  missed.forEach(({ m }) =>
    counts.set(m.category, (counts.get(m.category) || 0) + 1),
  );
  return (
    <div className="mistakes">
      <h3>Review missed scams</h3>
      <p>
        {[...counts]
          .sort((a, b) => b[1] - a[1])
          .map(([key, n]) => key + " × " + n)
          .join(" · ")}
      </p>
      {missed.map(({ i, m }) => (
        <button className="option" key={i} onClick={() => inspect(i)}>
          <div>
            <b>
              Round {i + 1} · {m.category}
              {g.answers[i] === -1 ? " · Timed out" : ""}
            </b>
            <p>{m.action}</p>
          </div>
          <ChevronRight className="ml-auto" />
        </button>
      ))}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
