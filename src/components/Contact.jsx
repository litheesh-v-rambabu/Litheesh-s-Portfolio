import { Suspense, lazy, useState } from "react";
import { motion } from "framer-motion";

import { contacts, profile } from "../constants";
import { IconArrowUpRight, IconCheck, IconCopy, IconPin, contactIcon } from "./ui/Icons";

// The 3D globe is loaded only on this page, after the form, so Three.js stays
// out of the main bundle.
const EarthCanvas = lazy(() => import("./canvas/Earth"));

const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL || "/api/contact.php";

const Field = ({ label, id, textarea, ...props }) => {
  const cls =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-[15px] text-white outline-none transition-colors placeholder-transparent focus:border-teal/60 focus:bg-white/[0.05]";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={5} className={`${cls} resize-none`} placeholder={label} {...props} />
      ) : (
        <input id={id} className={cls} placeholder={label} {...props} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11.5px] font-medium uppercase tracking-wider text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[14px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[11.5px] peer-focus:uppercase peer-focus:tracking-wider peer-focus:text-teal"
      >
        {label}
      </label>
    </div>
  );
};

const CopyRow = ({ contact }) => {
  const [copied, setCopied] = useState(false);
  const Icon = contactIcon(contact.name);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = contact.link;
    }
  };
  return (
    <div className="card flex items-center gap-3 p-3 pr-2">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
        <Icon width={18} height={18} />
      </span>
      <a href={contact.link} className="min-w-0 flex-1">
        <span className="block text-[11.5px] uppercase tracking-wider text-muted">{contact.name}</span>
        <span className="block truncate text-[14.5px] text-white">{contact.value}</span>
      </a>
      <button
        onClick={copy}
        aria-label={`Copy ${contact.name.toLowerCase()}`}
        className="grid h-9 w-9 place-items-center rounded-lg text-secondary transition-colors hover:bg-white/5 hover:text-white"
      >
        {copied ? <IconCheck width={16} height={16} className="text-teal" /> : <IconCopy width={16} height={16} />}
      </button>
    </div>
  );
};

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSent(false);
    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Something went wrong. Please try again.");
      }
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const links = contacts.filter((c) => c.type === "link");
  const copyable = contacts.filter((c) => c.type === "copy");

  return (
    <section className="container-x pb-24 pt-36 sm:pt-44">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        {/* Left: intro + direct contact */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 font-display text-[40px] font-bold leading-[1.05] tracking-tight text-white sm:text-[56px]">
            Let's build something <span className="gradient-text">great</span>.
          </h1>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-secondary">
            Hiring for an AI/ML role, starting a research project or need a hand with a product? Send a note and I'll get back to you.
          </p>

          <p className="mt-6 flex items-center gap-4 text-[14px] text-secondary">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" /> {profile.availability}
            </span>
            <span className="flex items-center gap-1.5">
              <IconPin width={15} height={15} /> {profile.location}
            </span>
          </p>

          <div className="mt-8 grid gap-3">
            {copyable.map((c) => (
              <CopyRow key={c.name} contact={c} />
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {links.map((c) => {
              const Icon = contactIcon(c.name);
              return (
                <a
                  key={c.name}
                  href={c.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex items-center gap-3 p-3"
                >
                  <Icon width={20} height={20} className="text-white" />
                  <span className="text-[14px] font-medium text-white">{c.name}</span>
                  <IconArrowUpRight width={16} height={16} className="ml-auto text-muted" />
                </a>
              );
            })}
          </div>

          <div className="relative mt-6 hidden h-[260px] lg:block" aria-hidden>
            <Suspense fallback={null}>
              <EarthCanvas />
            </Suspense>
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="gradient-border h-fit rounded-3xl bg-surface/80 p-6 backdrop-blur sm:p-8"
        >
          <h2 className="font-display text-[22px] font-semibold text-white">Send a message</h2>
          <p className="mt-1 text-[14px] text-secondary">All fields are required.</p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            <Field label="Your name" id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} required />
            <Field label="Email address" id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} required />
            <Field label="What would you like to discuss?" id="message" name="message" textarea value={form.message} onChange={handleChange} required />

            <button type="submit" disabled={loading} className="btn-primary mt-2 h-12 disabled:opacity-60">
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" /> Sending…
                </>
              ) : (
                <>
                  Send message <IconArrowUpRight width={16} height={16} />
                </>
              )}
            </button>

            <div aria-live="polite" className="min-h-[22px] text-[14px]">
              {sent && <p className="text-emerald-400">Thanks! Your message is on its way. I'll reply soon.</p>}
              {error && <p className="text-rose-400">{error}</p>}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
