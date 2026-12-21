import { profile, bio, focusAreas, skillGroups, experiences, projects, showcase, certifications, achievements } from "../../constants";
import { findResponse, intents } from "../Chatbot";

/*
 * Bit's brain: answers questions about Litheesh from the site's own content.
 * Every role, project, skill group, certificate and fact on the site becomes a
 * small document; a question is matched against them by keyword overlap
 * (with synonyms and rare words weighted higher). The hand-written chat
 * answers win when they match strongly. Nothing leaves the browser.
 */

const STOP = new Set("a an the is are was were be been am do does did of to in on at for from by with and or but if then so as it its this that these those what which who whom whose how why when where can could would should will shall may might must he him his she her they them their you your i me my we us our about tell show give any some much many more most very just also has have had get got please know there here into over than".split(" "));

const SYNONYMS = {
  job: ["experience", "work", "role"], jobs: ["experience", "work", "role"], worked: ["experience", "work"], working: ["experience", "work"],
  employer: ["experience", "company"], company: ["experience"], companies: ["experience"], intern: ["internship", "experience"],
  school: ["education", "university"], college: ["education", "university"], study: ["education"], studied: ["education"], degree: ["education"], masters: ["education", "m.s."],
  ml: ["machine", "learning"], ai: ["artificial", "intelligence"], llm: ["llms", "language", "model"], llms: ["llm"], genai: ["generative", "llm"],
  cv: ["computer", "vision"], rl: ["reinforcement"], nlp: ["language"], gen: ["generative"],
  cloud: ["aws"], devops: ["ci/cd", "docker"], mlops: ["serving", "monitoring", "docker"], deploy: ["serving", "docker", "aws"],
  hire: ["available"], hiring: ["available"], reach: ["contact"], email: ["contact"], phone: ["contact"],
  live: ["location", "based"], located: ["location", "based"], where: ["location"], from: ["location"],
  cert: ["certification"], certs: ["certification"], certificate: ["certification"], certified: ["certification"],
  paper: ["publication", "research"], published: ["publication", "research"], research: ["publication"],
  stack: ["skills"], tech: ["skills"], tools: ["skills"], languages: ["skills", "python"], language: ["skills"],
  best: ["strongest"], favorite: ["strongest"], proud: ["strongest"], top: ["strongest"],
};

const stem = (w) => w.replace(/(ing|ies|es|s|ed)$/, (m) => (m === "ies" ? "y" : ""));
const words = (text) =>
  String(text).toLowerCase().replace(/[^a-z0-9.+#/ -]/g, " ").split(/[\s/-]+/).map((w) => w.replace(/^\.+|\.+$/g, "")).filter((w) => w && !STOP.has(w));

function expand(tokens) {
  const out = [];
  for (const t of tokens) { out.push(t); for (const s of SYNONYMS[t] || []) out.push(...words(s)); }
  return [...new Set(out.map(stem))];
}

/* ---- the documents ---- */
const docs = [];
const add = (title, keys, body, chips) => docs.push({ title, keys, body, chips });
const school = profile.education || [];

add("About Litheesh", "about who litheesh summary overview background introduce strongest", `${bio.join("\n\n")}`, ["His experience", "Best project?", "Contact info"]);
add("Location", "location based live city timezone new york", `Litheesh is based in **${profile.location}**.`, ["Is he available?", "Contact info"]);
add("Availability", "available availability open hire hiring role job full time looking", `**${profile.availability}.** The quickest way to reach him is **${profile.email}**.`, ["Contact info", "Fit for an FDE role?"]);
add("Contact", "contact email reach linkedin github message", `**Email:** ${profile.email}\n**LinkedIn:** ${profile.linkedin.replace("https://www.", "")}\n**GitHub:** ${profile.github.replace("https://", "")}`, ["Is he available?"]);
school.forEach((e) => add(e.degree, `education university degree ${e.school} ${e.degree}`, `**${e.degree}**\n${e.school}\n${e.date}`, ["His experience", "His skills"]));
focusAreas.forEach((f) => add(f.title, `skills focus ${f.title}`, `**${f.title}**\n${f.description}`, ["His skills", "Best project?"]));
skillGroups.forEach((g) => add(`Skills: ${g.title}`, `skills ${g.title} ${g.items.join(" ")}`, `**${g.title}**\n${g.items.join(", ")}`, ["His projects", "His experience"]));
(experiences || []).forEach((x) => add(`${x.title}, ${x.company_name}`, `experience work role company ${x.title} ${x.company_name} ${x.location}`, `**${x.title}, ${x.company_name}**\n${x.date} · ${x.location}\n${(x.points || []).slice(0, 3).map((p) => `• ${p}`).join("\n")}`, ["His experience", "His projects"]));
(projects || []).forEach((p) => {
  const star = showcase.some((s) => p.name.toLowerCase().startsWith(s.name.toLowerCase())) ? "strongest showcase" : "";
  add(p.name, `project ${p.name} ${star} ${(p.tags || []).map((t) => t.name).join(" ")} ${p.category || ""}`,
    `**${p.name}**\n${p.description || ""}\n${(p.bullets || []).slice(0, 3).map((b) => `• ${b}`).join("\n")}`, ["Best project?", "His skills"]);
});
certifications.forEach((c) => add(c.title, `certification ${c.title} ${c.subtitle} ${(c.tags || []).join(" ")}`, `**${c.title}**\n${c.subtitle} · ${c.date}\n${c.description}`, ["His certifications", "His projects"]));
achievements.forEach((a) => add(a.title, `achievement ${a.title} ${(a.tags || []).join(" ")}`, `**${a.title}**\n${a.subtitle} · ${a.date}\n${a.description}`, ["His certifications", "His projects"]));

docs.forEach((d) => {
  d.k = new Set(expand(words(`${d.title} ${d.keys}`)));
  d.b = new Set(expand(words(d.body)));
});
const df = new Map();
docs.forEach((d) => new Set([...d.k, ...d.b]).forEach((t) => df.set(t, (df.get(t) || 0) + 1)));
const idf = (t) => Math.log(1 + docs.length / (df.get(t) || docs.length));

function search(q) {
  const qt = expand(words(q));
  return docs
    .map((d) => ({ d, s: qt.reduce((s, t) => s + (d.k.has(t) ? 3 * idf(t) : 0) + (d.b.has(t) ? idf(t) : 0), 0) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s);
}

// Words Bit knows: everything on the site plus the chat's keywords.
const known = new Set(df.keys());
intents.forEach((it) => it.tags.forEach((t) => words(t).forEach((w) => known.add(stem(w)))));
const GENERIC = new Set(expand(words("favorite favourite years year long kind type use used using built build make made work done ever good great well like worst way ways thing things stuff someone person guy candidate role new need want think know knows familiar experienced skilled strong level every litheesh velakaturi rambabu explain describe list name names field area areas real really actually currently now today recent latest previous past before first last tell something anything everything else other")));
const unknownWords = (q) => words(q).filter((w) => w.length >= 4 && !GENERIC.has(stem(w)) && !known.has(stem(w)));

/* ---- the answer ---- */
const asBit = (text) => text.replace(/SHISIYA/g, "Bit");

export function answer(q) {
  const missing = unknownWords(q);
  if (missing.length) {
    return {
      topic: "not on the site",
      text: `I don't see **${missing.join(", ")}** anywhere on Litheesh's site, so I can't say. You could ask him directly at **${profile.email}**.`,
      chips: ["His skills", "His projects", "Contact info"],
    };
  }
  const intent = findResponse(q);
  const hits = search(q);
  const top = hits[0];

  // A strong hand-written answer wins; so does small talk.
  if (intent.topic !== "no exact match" && (!top || intent.topic === null || intent.score >= 3 || top.s < 6)) {
    return { topic: intent.topic, text: asBit(intent.response), chips: intent.chips };
  }
  if (!top || top.s < 2.5) {
    return {
      topic: "no match",
      text: `I couldn't find that on Litheesh's site. I know his **projects**, **experience**, **skills**, **education**, **certifications** and how to **contact** him. For anything else, email him at **${profile.email}**.`,
      chips: ["His projects", "His experience", "Contact info"],
    };
  }
  const also = hits.slice(1, 3).filter((h) => h.s >= top.s * 0.6).map((h) => h.d.title);
  return {
    topic: top.d.title,
    text: top.d.body + (also.length ? `\n\nAlso related: ${also.join("; ")}.` : ""),
    chips: [...also.slice(0, 2), ...top.d.chips].slice(0, 3),
  };
}
