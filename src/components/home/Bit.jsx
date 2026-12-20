import { useCallback, useEffect, useRef, useState } from "react";
import { profile, showcase } from "../../constants";

/*
 * Bit: a small agentic pet that lives on the home page.
 * It perceives (cursor, the section being read, the project card you rest on),
 * plans (shows its steps), and acts (guides a tour, points to a project,
 * finds the contact details). Everything runs in the page; no AI model is called.
 */

const SECTIONS = { top: "Intro", work: "Projects", proof: "Experience", contact: "Contact" };
const STEP_MS = 260;
const IDLE_MS = 20000;

const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage may be off */ } },
};

// One line per project, from its own impact figures.
const projectLine = (p) =>
  `${p.impact.slice(0, 2).map((m) => `${m.metric} ${m.text}`).join(", ")}.`;

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const Bit = () => {
  const petRef = useRef(null);
  const rigRef = useRef(null);
  const eyes = useRef([]);
  const mouthRef = useRef(null);
  const run = useRef(0);
  const spot = useRef(null);
  const drag = useRef(null);
  const idle = useRef(0);
  const napRef = useRef(false);
  const sectionRef = useRef("top");

  const [hidden, setHidden] = useState(() => !!store.get("bit-hidden"));
  const [napping, setNapping] = useState(false);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(null); // { steps, n, text, acts }
  const [section, setSection] = useState("top");
  const [left, setLeft] = useState(false);
  const [below, setBelow] = useState(false);

  const thinking = msg && msg.n < msg.steps.length;

  /* ---- face ---- */
  const face = useCallback((kind) => {
    const tall = kind === "sleep" ? 2.5 : kind === "happy" ? 6 : 14;
    eyes.current.forEach((e) => { if (e) { e.setAttribute("height", tall); e.setAttribute("y", 42 - tall / 2); } });
    mouthRef.current?.setAttribute("d", kind === "happy" ? "M36 53 Q42 59 48 53" : kind === "sleep" ? "M38 55 H46" : "M37 54 Q42 57.5 47 54");
  }, []);

  const hop = useCallback(() => {
    const rig = rigRef.current;
    if (!rig || reduced()) return;
    rig.classList.remove("bit-hop");
    void rig.getBBox();
    rig.classList.add("bit-hop");
    setTimeout(() => rig.classList.remove("bit-hop"), 520);
  }, []);

  /* ---- talking: show the plan, tick each step, then the answer ---- */
  const say = useCallback((steps, text, acts = []) => {
    const id = ++run.current;
    setOpen(true);
    setMsg({ steps, n: 0, text, acts });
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
    close(); napRef.current = true; setNapping(true); face("sleep");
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
      i < stops.length - 1
        ? [["Next", () => tourStop(i + 1)], ["End tour", close]]
        : [["Copy email", null, copyEmail], ["Done", close]]
    );
  };
  const best = () => {
    goTo("work", card(0));
    say(
      [`Compare ${showcase.length} projects by results`, "Pick the strongest", "Point to it"],
      <><b>{showcase[0].name}.</b> {projectLine(showcase[0])}</>,
      [["Another one", () => { const p = showcase[2] || showcase[1]; goTo("work", card(showcase.indexOf(p))); say(["Pick a different kind of project"], <><b>{p.name}.</b> {projectLine(p)}</>, [["Back to menu", menu]]); }], ["Back to menu", menu]]
    );
  };
  const reach = () => {
    goTo("contact", document.querySelector("#contact button"));
    say(["Find the contact details"], <>Email is quickest: <b>{profile.email}</b>.</>, [["Copy email", null, copyEmail], ["Back to menu", menu]]);
  };
  const hide = () => { close(); setHidden(true); store.set("bit-hidden", true); };
  function menu() {
    say([], "What should I do?", [["Give me a tour", () => tourStop(0)], ["Best project", best], ["How to reach him", reach], ["Take a nap", nap], ["Hide Bit", hide]]);
  }

  /* ---- perceiving the page ---- */
  useEffect(() => {
    const pos = store.get("bit-pos");
    if (pos) place(pos.x * window.innerWidth, pos.y * window.innerHeight);

    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) {
        const id = e.target.id || "top";
        sectionRef.current = id; setSection(id);
      }
    }, { rootMargin: "-45% 0px -45% 0px" });
    const hero = document.querySelector('section[aria-label="Introduction"]');
    if (hero) io.observe(hero);
    ["work", "proof", "contact"].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });

    let hoverT = 0;
    const cards = [...document.querySelectorAll("#work article")];
    const enter = (i) => () => {
      clearTimeout(hoverT);
      hoverT = setTimeout(() => {
        if (napRef.current || petRef.current?.dataset.open === "1" || !showcase[i]) return;
        hop();
        say([`Notice: you're reading ${showcase[i].name}`, "Look up its best results"], projectLine(showcase[i]), [["Open menu", menu], ["Thanks", close]]);
      }, 1400);
    };
    const leave = () => clearTimeout(hoverT);
    const handlers = cards.map((c, i) => { const h = enter(i); c.addEventListener("pointerenter", h); c.addEventListener("pointerleave", leave); return h; });

    const look = (e) => {
      if (napRef.current || !petRef.current) return;
      const r = petRef.current.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const a = Math.atan2(e.clientY - cy, e.clientX - cx), d = Math.min(1, Math.hypot(e.clientX - cx, e.clientY - cy) / 300);
      eyes.current.forEach((el) => el?.setAttribute("transform", `translate(${Math.cos(a) * 5 * d} ${Math.sin(a) * 4 * d})`));
    };
    const poke = () => {
      clearTimeout(idle.current); wake();
      idle.current = setTimeout(() => { if (petRef.current?.dataset.open !== "1") nap(); }, IDLE_MS);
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

    const greet = setTimeout(() => {
      if (store.get("bit-hidden") || store.get("bit-greeted")) return;
      store.set("bit-greeted", true); hop();
      say(["Read the page", `Find ${showcase.length} projects and the contact details`], "Hi, I'm Bit. I live on this page and know my way around it. Want a quick tour?", [["Give me a tour", () => tourStop(0)], ["Not now", close]]);
    }, 1800);

    return () => {
      io.disconnect();
      cards.forEach((c, i) => { c.removeEventListener("pointerenter", handlers[i]); c.removeEventListener("pointerleave", leave); });
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", poke);
      window.removeEventListener("keydown", onKey);
      [hoverT, idle.current, blinkT, greet].forEach(clearTimeout);
      run.current++;
      clearSpot();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---- drag, or click for the menu ---- */
  function place(x, y) {
    const el = petRef.current; if (!el) return;
    const w = el.offsetWidth || 80, h = el.offsetHeight || 88;
    x = Math.max(8, Math.min(window.innerWidth - w - 8, x));
    y = Math.max(80, Math.min(window.innerHeight - h - 28, y));
    Object.assign(el.style, { left: `${x}px`, top: `${y}px`, right: "auto", bottom: "auto" });
    setLeft(x < window.innerWidth / 2 - w / 2);
    setBelow(y < 380);
  }
  const toggle = () => {
    if (napRef.current) { wake(); say([], "Oh, hi! I was resting my eyes.", [["Open menu", menu]]); return; }
    open ? close() : menu();
  };
  const onDown = (e) => {
    const r = petRef.current.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onDrag = (e) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 5) return;
    d.moved = true; place(d.l + dx, d.t + dy);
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

  const status = napping ? "Napping" : thinking ? "Thinking" : `Watching · ${SECTIONS[section] || "Page"}`;

  return (
    <div ref={petRef} className={`bit ${napping ? "is-napping" : ""} ${thinking ? "is-thinking" : ""}`} data-open={open ? "1" : "0"}>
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
              <p className="bit-say">{msg.text}</p>
              {msg.acts.length > 0 && (
                <div className="bit-acts">
                  {msg.acts.map(([label, fn, withLabel]) => <ActButton key={`${run.current}-${label}`} label={label} fn={fn} withLabel={withLabel} />)}
                </div>
              )}
            </>
          )}
        </div>
      )}
      <button type="button" className="bit-body" aria-label="Bit, the site pet. Open its menu." onPointerDown={onDown} onPointerMove={onDrag} onPointerUp={onUp} onClick={onClick}>
        <svg viewBox="0 0 84 92" aria-hidden="true">
          <g ref={rigRef} className="bit-rig">
            <line x1="42" y1="16" x2="42" y2="6" stroke="#ffb020" strokeWidth="2.5" strokeLinecap="round" />
            <circle className="bit-bulb" cx="42" cy="5" r="4" fill="#ffb020" />
            <rect x="8" y="16" width="68" height="60" rx="20" fill="#131318" stroke="#ffb020" strokeWidth="2.5" />
            <rect x="16" y="26" width="52" height="34" rx="11" fill="#0a0a0f" />
            <rect ref={(el) => (eyes.current[0] = el)} x="27" y="35" width="9" height="14" rx="4.5" fill="#fff" />
            <rect ref={(el) => (eyes.current[1] = el)} x="48" y="35" width="9" height="14" rx="4.5" fill="#fff" />
            <path ref={mouthRef} d="M37 54 Q42 57.5 47 54" stroke="#ffb020" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <circle cx="21" cy="52" r="2.6" fill="#8b7cff" opacity=".7" />
            <circle cx="63" cy="52" r="2.6" fill="#8b7cff" opacity=".7" />
            <rect x="22" y="76" width="12" height="8" rx="4" fill="#ffb020" />
            <rect x="50" y="76" width="12" height="8" rx="4" fill="#ffb020" />
          </g>
          <g className="bit-zzz" fill="#a1a1aa" fontFamily="'Inter Tight', sans-serif" fontWeight="800">
            <text x="70" y="18" fontSize="12">z</text>
            <text x="76" y="8" fontSize="9">z</text>
          </g>
        </svg>
      </button>
      <div className="bit-status"><i />{status}</div>
    </div>
  );
};

// A bubble button; "Copy email" style buttons get a setter for their own label.
const ActButton = ({ label, fn, withLabel }) => {
  const [text, setText] = useState(label);
  return (
    <button type="button" onClick={() => (withLabel ? withLabel(setText) : fn())}>{text}</button>
  );
};

export default Bit;
