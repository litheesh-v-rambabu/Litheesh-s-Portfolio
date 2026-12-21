import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { profile, showcase, proof, projects, certifications, achievements } from "../../constants";
import { renderText } from "../Chatbot";
import { answer } from "./bitBrain";

/*
 * Bit: a small agentic pet that lives on every page.
 * It perceives (cursor, the page and section being read, the project card you
 * rest on), plans (it shows its steps), and acts (tours the home page, points
 * to a project, finds the contact details, answers questions from the resume).
 * It wanders a little along the bottom of the screen when nobody needs it.
 * Everything runs in the page; no AI model is called.
 */

const SECTIONS = { top: "Intro", work: "Projects", proof: "Experience", contact: "Contact" };
const PAGES = {
  "/": "Home", "/about": "About", "/experience": "Experience", "/projects": "Projects",
  "/certifications": "Certifications", "/achievements": "Achievements", "/contact": "Contact",
  "/privacy-policy": "Privacy",
};
const STEP_MS = 260;
const IDLE_MS = 20000;
const EYE_Y = 46;

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage may be off */ } },
};
const reduced = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// One line per project, from its own impact figures.
const projectLine = (p) => `${p.impact.slice(0, 2).map((m) => `${m.metric} ${m.text}`).join(", ")}.`;

// A short tip for each page, from the site's own content.
const pageTip = (path) => {
  const school = profile.education?.[0];
  switch (path) {
    case "/about":
      return `${profile.firstName} is an ${profile.role} in ${profile.location}${school ? `, studying for an ${school.degree} at ${school.school}` : ""}.`;
    case "/experience":
      return proof.length > 1 ? `Start at the top: ${proof[0].note} at ${proof[0].name}, then ${proof[1].note} at ${proof[1].name}.` : "His roles are listed newest first.";
    case "/projects":
      return `${projects.length} projects live here. The ${showcase.length} on the home page are the ones to read first.`;
    case "/certifications":
      return certifications.length ? `${certifications.length} certifications, led by ${certifications[0].title}.` : "Certifications are listed here.";
    case "/achievements":
      return achievements.length ? `Highlights include ${achievements[0].title}.` : "Achievements are listed here.";
    case "/contact":
      return `Email is the quickest way to reach him: ${profile.email}.`;
    case "/privacy-policy":
      return "This page explains how the site handles your data.";
    default:
      return "This page doesn't exist, but the home page has everything.";
  }
};

const Bit = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === "/";

  const petRef = useRef(null);
  const walkRef = useRef(null);
  const rigRef = useRef(null);
  const eyes = useRef([]);
  const run = useRef(0);
  const spot = useRef(null);
  const drag = useRef(null);
  const idle = useRef(0);
  const napRef = useRef(false);
  const openRef = useRef(false);
  const offset = useRef(0);

  const [hidden, setHidden] = useState(() => !!store.get("bit-hidden"));
  const [napping, setNapping] = useState(false);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(null); // { steps, n, text, acts, ask }
  const [section, setSection] = useState("top");
  const [left, setLeft] = useState(false);
  const [below, setBelow] = useState(false);
  const [walk, setWalk] = useState(null); // "left" | "right" | null

  const thinking = msg && msg.n < msg.steps.length;
  openRef.current = open;

  /* ---- face ---- */
  const face = useCallback((kind) => {
    const tall = kind === "sleep" ? 2 : kind === "happy" ? 4 : 9;
    eyes.current.forEach((e) => { if (e) { e.setAttribute("height", tall); e.setAttribute("y", EYE_Y - tall / 2); } });
  }, []);

  const hop = useCallback(() => {
    const rig = rigRef.current;
    if (!rig || reduced()) return;
    rig.classList.remove("bit-hop");
    void rig.getBBox();
    rig.classList.add("bit-hop");
    setTimeout(() => rig.classList.remove("bit-hop"), 520);
  }, []);

  /* ---- moving: wander a little along the bottom ---- */
  const setOffset = (x, ms) => {
    offset.current = x;
    const w = walkRef.current; if (!w) return;
    w.style.transition = ms ? `transform ${ms}ms ease-in-out` : "none";
    w.style.transform = `translateX(${x}px)`;
  };
  const stopWalking = () => {
    const w = walkRef.current;
    if (w) {
      let x = offset.current;
      try { x = new DOMMatrixReadOnly(getComputedStyle(w).transform).m41; } catch { /* keep target */ }
      setOffset(x, 0);
    }
    setWalk(null);
  };

  const sideOf = () => {
    const r = (walkRef.current || petRef.current)?.getBoundingClientRect();
    if (!r) return;
    setLeft(r.left + r.width / 2 < window.innerWidth / 2);
    setBelow(r.top < 380);
  };

  /* ---- talking: show the plan, tick each step, then the answer ---- */
  const say = useCallback((steps, text, acts = [], ask = false) => {
    const id = ++run.current;
    stopWalking(); sideOf();
    setOpen(true);
    setMsg({ steps, n: 0, text, acts, ask });
    const tick = (n) => {
      if (id !== run.current) return;
      setMsg((m) => (m ? { ...m, n } : m));
      if (n < steps.length) setTimeout(() => tick(n + 1), reduced() ? 60 : STEP_MS);
      else { face("happy"); setTimeout(() => !napRef.current && face("normal"), 700); }
    };
    if (!steps.length) { tick(0); return; }
    setTimeout(() => tick(1), reduced() ? 60 : STEP_MS);
  }, [face]);

  const clearSpot = () => { spot.current?.classList.remove("bit-spot"); spot.current = null; };
  const close = useCallback(() => { run.current++; setOpen(false); setMsg(null); clearSpot(); }, []);
  const goTo = (id, el) => {
    if (id === "top") window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
    clearSpot();
    if (el) { el.classList.add("bit-spot"); spot.current = el; }
    hop();
  };
  const card = (i) => document.querySelectorAll("#work article")[i];

  /* ---- what Bit can do ---- */
  const nap = useCallback(() => {
    close(); stopWalking(); napRef.current = true; setNapping(true); face("sleep");
    eyes.current.forEach((e) => e?.removeAttribute("transform"));
  }, [close, face]);
  const wake = useCallback(() => {
    if (!napRef.current) return;
    napRef.current = false; setNapping(false); face("normal"); hop();
  }, [face, hop]);

  const copyEmail = (setLabel) =>
    navigator.clipboard?.writeText(profile.email).then(() => setLabel("Copied"), () => setLabel("Copy blocked"));

  const stops = [
    ["top", null, `This is ${profile.firstName}, an ${profile.role} who builds LLM agents, RAG systems and forecasting models, and ships them as tested APIs.`],
    ["work", () => card(0), `${showcase.length} case studies, each told as problem, solution and impact. This first one is the strongest.`],
    ["proof", null, "Where he has worked and studied, from Origin Studios today back to his B.E. in AI & ML."],
    ["contact", () => document.querySelector("#contact button"), "Email is the quickest way to reach him. GitHub and LinkedIn sit right beside it."],
  ];
  const tourStop = (i) => {
    const [id, el, line] = stops[i];
    goTo(id, el && el());
    say(
      i === 0 ? [`Plan: ${stops.length} stops on this page`, `Go to ${SECTIONS[id]}`] : [`Go to ${SECTIONS[id]}`],
      <><b>{i + 1} of {stops.length}.</b> {line}</>,
      i < stops.length - 1 ? [["Next", () => tourStop(i + 1)], ["End tour", close]] : [["Copy email", null, copyEmail], ["Done", close]]
    );
  };
  const best = () => {
    const p = showcase[0];
    if (isHome) goTo("work", card(0));
    say(
      [`Compare ${showcase.length} projects by results`, "Pick the strongest"],
      <><b>{p.name}.</b> {projectLine(p)}</>,
      isHome ? [["Back to menu", menu]] : [["See it", () => { close(); navigate("/#work"); }], ["Back to menu", menu]]
    );
  };
  const reach = () => {
    if (isHome) goTo("contact", document.querySelector("#contact button"));
    say(["Find the contact details"], <>Email is quickest: <b>{profile.email}</b>.</>,
      [["Copy email", null, copyEmail], ...(pathname === "/contact" || isHome ? [] : [["Contact page", () => { close(); navigate("/contact"); }]]), ["Back to menu", menu]]);
  };
  const tip = () => say([`Read the ${PAGES[pathname] || "current"} page`], pageTip(pathname),
    pathname in PAGES ? [["Back to menu", menu]] : [["Go home", () => { close(); navigate("/"); }]]);
  const ask = (q) => {
    if (!q) { say([], "Ask me about his projects, experience, skills or how to reach him.", [["Back to menu", menu]], true); return; }
    const r = answer(q);
    say(
      r.topic ? ["Plan: understand the question", `Search the site · ${r.topic}`] : [],
      <div className="bit-answer">{renderText(r.text)}</div>,
      [...(r.chips || []).slice(0, 3).map((c) => [c, () => ask(c)]), ["Menu", menu]],
      true
    );
  };
  const hide = () => { close(); stopWalking(); setHidden(true); store.set("bit-hidden", true); };
  function menu() {
    say([], "What should I do?", [
      ...(isHome ? [["Give me a tour", () => tourStop(0)]] : [["Tip for this page", tip]]),
      ["Ask me anything", () => ask("")],
      ["Best project", best],
      ["How to reach him", reach],
      ["Take a nap", nap],
      ["Hide Bit", hide],
    ]);
  }

  /* ---- always on: eyes, blinking, idle naps, wandering ---- */
  useEffect(() => {
    const pos = store.get("bit-pos");
    if (pos) place(pos.x * window.innerWidth, pos.y * window.innerHeight);

    const look = (e) => {
      if (napRef.current || !walkRef.current) return;
      const r = walkRef.current.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const a = Math.atan2(e.clientY - cy, e.clientX - cx), d = Math.min(1, Math.hypot(e.clientX - cx, e.clientY - cy) / 300);
      eyes.current.forEach((el) => el?.setAttribute("transform", `translate(${Math.cos(a) * 4 * d} ${Math.sin(a) * 2 * d})`));
    };
    const poke = () => {
      clearTimeout(idle.current); wake();
      idle.current = setTimeout(() => { if (!openRef.current) nap(); }, IDLE_MS);
    };
    const onMove = (e) => { look(e); poke(); };
    const onKey = (e) => { poke(); if (e.key === "Escape") close(); };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", poke, { passive: true });
    window.addEventListener("keydown", onKey);
    poke();

    let blinkT = 0;
    const blink = () => {
      if (!napRef.current) { face("sleep"); setTimeout(() => !napRef.current && face("normal"), 130); }
      blinkT = setTimeout(blink, 2800 + Math.random() * 3500);
    };
    blinkT = setTimeout(blink, 2500);

    // Wander: every few seconds, stroll a short way along the bottom, then rest.
    let wanderT = 0;
    const wander = () => {
      wanderT = setTimeout(wander, 5000 + Math.random() * 5000);
      const pet = petRef.current;
      if (!pet || reduced() || napRef.current || openRef.current || drag.current) return;
      const base = pet.getBoundingClientRect(); // the home spot; the walker moves inside it
      const room = Math.min(window.innerWidth < 640 ? 150 : 280, window.innerWidth * 0.4);
      const minX = Math.max(-room, 12 - base.left), maxX = Math.min(room, window.innerWidth - base.right - 12);
      let to = minX + Math.random() * (maxX - minX);
      if (Math.abs(to - offset.current) < 40) to = Math.random() < 0.5 ? minX : maxX;
      const dist = Math.abs(to - offset.current);
      const ms = Math.max(900, dist * 22);
      setWalk(to < offset.current ? "left" : "right");
      setOffset(to, ms);
      setTimeout(() => { if (!openRef.current) setWalk(null); }, ms);
    };
    wanderT = setTimeout(wander, 4000);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", poke);
      window.removeEventListener("keydown", onKey);
      [idle.current, blinkT, wanderT].forEach(clearTimeout);
      run.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- per page: sections, project cards, first-visit greeting ---- */
  useEffect(() => {
    close();
    setSection("top");
    if (!isHome) return undefined;

    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) setSection(e.target.id || "top");
    }, { rootMargin: "-45% 0px -45% 0px" });
    const t = setTimeout(() => {
      const hero = document.querySelector('section[aria-label="Introduction"]');
      if (hero) io.observe(hero);
      ["work", "proof", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    }, 100);

    let hoverT = 0;
    const onOver = (e) => {
      const art = e.target.closest?.("#work article");
      if (!art) return;
      const i = [...document.querySelectorAll("#work article")].indexOf(art);
      clearTimeout(hoverT);
      hoverT = setTimeout(() => {
        if (napRef.current || openRef.current || !showcase[i]) return;
        hop();
        say([`Notice: you're reading ${showcase[i].name}`, "Look up its best results"], projectLine(showcase[i]), [["Open menu", menu], ["Thanks", close]]);
      }, 1400);
    };
    const onOut = (e) => { if (e.target.closest?.("#work article")) clearTimeout(hoverT); };
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);

    const greet = setTimeout(() => {
      if (store.get("bit-hidden") || store.get("bit-greeted")) return;
      store.set("bit-greeted", true); hop();
      say(["Read the page", `Find ${showcase.length} projects and the contact details`], "Hi, I'm Bit. I live on this site and know my way around it. Want a quick tour?", [["Give me a tour", () => tourStop(0)], ["Not now", close]]);
    }, 1800);

    return () => {
      io.disconnect(); clearTimeout(t); clearTimeout(hoverT); clearTimeout(greet);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      clearSpot();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  /* ---- drag, or click for the menu ---- */
  function place(x, y) {
    const el = petRef.current; if (!el) return;
    const w = el.offsetWidth || 80, h = el.offsetHeight || 96;
    x = Math.max(8, Math.min(window.innerWidth - w - 8, x));
    y = Math.max(80, Math.min(window.innerHeight - h - 28, y));
    Object.assign(el.style, { left: `${x}px`, top: `${y}px`, right: "auto", bottom: "auto" });
  }
  const toggle = () => {
    if (napRef.current) { wake(); say([], "Oh, hi! I was resting my eyes.", [["Open menu", menu]]); return; }
    open ? close() : menu();
  };
  const onDown = (e) => {
    const r = walkRef.current.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onDrag = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    if (!d.moved) { d.moved = true; setOffset(0, 0); setWalk(null); }
    place(d.l + dx, d.t + dy);
  };
  const onUp = () => {
    const d = drag.current; drag.current = null; if (!d) return;
    if (d.moved) { const r = petRef.current.getBoundingClientRect(); store.set("bit-pos", { x: r.left / window.innerWidth, y: r.top / window.innerHeight }); return; }
    toggle();
  };
  const onClick = (e) => { if (e.detail === 0) toggle(); }; // keyboard

  if (hidden) {
    return (
      <button type="button" className="bit-back" onClick={() => { setHidden(false); store.set("bit-hidden", false); setTimeout(() => { hop(); say([], "I'm back. Click me any time.", [["Open menu", menu]]); }, 50); }}>
        Bring Bit back
      </button>
    );
  }

  const where = isHome ? SECTIONS[section] : PAGES[pathname] || "Page";
  const status = napping ? "Napping" : thinking ? "Thinking" : walk ? "Strolling" : `Watching · ${where}`;

  return (
    <div ref={petRef} className="bit">
      <div ref={walkRef} className={`bit-walker ${napping ? "is-napping" : ""} ${thinking ? "is-thinking" : ""} ${walk ? `is-walking to-${walk}` : ""}`}>
        {open && msg && (
          <div className={`bit-bubble ${left ? "is-left" : ""} ${below ? "is-below" : ""}`} role="dialog" aria-label="Bit" aria-live="polite">
            <div className="bit-who">
              <b>Bit</b>
              <button type="button" onClick={close} aria-label="Close">✕</button>
            </div>
            {msg.steps.length > 0 && (
              <div className="bit-steps">
                {msg.steps.slice(0, Math.min(msg.n + 1, msg.steps.length)).map((s, i) => (
                  <div key={s} className={i < msg.n ? "" : "is-wait"}><em>{i < msg.n ? "✓" : "·"}</em><span>{s}</span></div>
                ))}
              </div>
            )}
            {msg.n >= msg.steps.length && (
              <>
                <div className="bit-say">{msg.text}</div>
                {msg.acts.length > 0 && (
                  <div className="bit-acts">
                    {msg.acts.map(([label, fn, withLabel]) => (
                      <ActButton key={`${run.current}-${label}`} label={label} fn={fn} withLabel={withLabel} />
                    ))}
                  </div>
                )}
              </>
            )}
            {msg.ask && (
              <form className="bit-ask" onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget; const q = f.q.value.trim(); if (q) { f.reset(); ask(q); } }}>
                <input name="q" type="text" autoComplete="off" placeholder="Ask me anything about Litheesh…" aria-label="Ask Bit a question" autoFocus />
                <button type="submit" aria-label="Ask">→</button>
              </form>
            )}
          </div>
        )}
        <button type="button" className="bit-body" aria-label="Bit, the site pet. Open its menu." onPointerDown={onDown} onPointerMove={onDrag} onPointerUp={onUp} onClick={onClick}>
          <svg viewBox="0 0 96 104" aria-hidden="true">
            <defs>
              <radialGradient id="bitCore" cx="38%" cy="30%" r="75%">
                <stop offset="0" stopColor="#3b3b4a" /><stop offset=".55" stopColor="#18181f" /><stop offset="1" stopColor="#0a0a0f" />
              </radialGradient>
              <radialGradient id="bitGlow" cx="50%" cy="50%" r="50%">
                <stop offset=".55" stopColor="#ffb020" stopOpacity=".22" /><stop offset="1" stopColor="#ffb020" stopOpacity="0" />
              </radialGradient>
            </defs>
            <ellipse className="bit-shadow" cx="48" cy="99" rx="16" ry="3" fill="#000" opacity=".45" />
            <g ref={rigRef} className="bit-rig">
              <circle className="bit-glow" cx="48" cy="46" r="38" fill="url(#bitGlow)" />
              {/* orbit ring, back half */}
              <g transform="rotate(-14 48 46)">
                <path d="M10 46 A38 11 0 0 1 86 46" stroke="#ffb020" strokeOpacity=".35" strokeWidth="2" fill="none" />
              </g>
              {/* antenna */}
              <line x1="48" y1="21" x2="48" y2="10" stroke="#8b7cff" strokeWidth="2" strokeLinecap="round" />
              <circle className="bit-bulb" cx="48" cy="8" r="3.2" fill="#8b7cff" />
              {/* core */}
              <circle cx="48" cy="46" r="26" fill="url(#bitCore)" stroke="#ffb020" strokeOpacity=".85" strokeWidth="1.6" />
              <ellipse cx="39" cy="31" rx="9" ry="4.5" fill="#fff" opacity=".12" transform="rotate(-25 39 31)" />
              <rect className="bit-visor" x="28" y="38" width="40" height="16" rx="8" fill="#050507" stroke="#ffb020" strokeOpacity=".35" strokeWidth=".8" />
              <g className="bit-eyes">
                <rect ref={(el) => (eyes.current[0] = el)} x="35" y="41.5" width="8" height="9" rx="4" fill="#ffb020" />
                <rect ref={(el) => (eyes.current[1] = el)} x="53" y="41.5" width="8" height="9" rx="4" fill="#ffb020" />
              </g>
              {/* orbit ring, front half, with a satellite */}
              <g transform="rotate(-14 48 46)">
                <path d="M10 46 A38 11 0 0 0 86 46" stroke="#ffb020" strokeWidth="2.2" fill="none" />
                {reduced() ? (
                  <circle className="bit-sat" cx="25" cy="54.5" r="2.8" fill="#fff7e0" />
                ) : (
                  <circle className="bit-sat" r="2.8" fill="#fff7e0">
                    <animateMotion dur="3.2s" repeatCount="indefinite" path="M10 46 A38 11 0 1 0 86 46 A38 11 0 1 0 10 46" />
                  </circle>
                )}
              </g>
              {/* hover thruster */}
              <path d="M42 71 H54 L51 76 H45 Z" fill="#2a2a33" stroke="#ffb020" strokeWidth="1.2" strokeLinejoin="round" />
              <ellipse className="bit-flame" cx="48" cy="81" rx="4" ry="4" fill="#ffb020" />
            </g>
            <g className="bit-zzz" fill="#a1a1aa" fontFamily="'Inter Tight', sans-serif" fontWeight="800">
              <text x="76" y="20" fontSize="12">z</text>
              <text x="83" y="10" fontSize="9">z</text>
            </g>
          </svg>
        </button>
        <div className="bit-status"><i />{status}</div>
      </div>
    </div>
  );
};

// A bubble button; "Copy email" style buttons get a setter for their own label.
const ActButton = ({ label, fn, withLabel }) => {
  const [text, setText] = useState(label);
  return <button type="button" onClick={() => (withLabel ? withLabel(setText) : fn())}>{text}</button>;
};

export default Bit;
