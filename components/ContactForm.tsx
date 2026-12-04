"use client";
import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SectionProps } from "./Home";
import { Heading } from "./ui";

export default function ContactForm({ data, meta }: SectionProps) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [v, setV] = useState({ budget: "", company: "", message: "", name: "", email: "", phone: "", website: "" });
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((o) => ({ ...o, [k]: e.target.value }));
  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (step < 2) {
      if (step === 0 && !picked.length) return setError("Pick at least one service.");
      return setStep(step + 1);
    }
    setState("sending");
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, services: picked.join(", ") }) });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error);
      setState("done");
    } catch (err) {
      setState("idle");
      setError(err instanceof Error && err.message ? err.message : "Request was not sent. Please try again.");
    }
  }

  return (
    <section id={meta.key} className="block contact">
      <Heading meta={meta} />
      <form onSubmit={submit} className="form">
        <div className="meter" aria-label={`Step ${step + 1} of 3`}><motion.i animate={{ width: `${state === "done" ? 100 : ((step + 1) / 3) * 100}%` }} /></div>
        {state === "done" ? (
          <motion.p className="done" role="status" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>{data.settings.form_success}</motion.p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} transition={{ duration: 0.25 }}>
              {step === 0 && <fieldset><legend>What do you need help with?</legend><div className="chips">
                {data.services.map((s) => <button type="button" key={s.id} aria-pressed={picked.includes(s.title)} onClick={() => toggle(s.title)}>{s.title}</button>)}
              </div></fieldset>}
              {step === 1 && <fieldset><legend>About your business</legend>
                <label>Company or page name<input value={v.company} onChange={set("company")} maxLength={190} /></label>
                <label>Monthly budget<select value={v.budget} onChange={set("budget")}><option value="">Not sure yet</option>{data.budgets.map((b) => <option key={b.id}>{b.label}</option>)}</select></label>
                <label>What is your goal?<textarea rows={3} value={v.message} onChange={set("message")} maxLength={3000} /></label>
              </fieldset>}
              {step === 2 && <fieldset><legend>Where should we reply?</legend>
                <label>Your name<input required value={v.name} onChange={set("name")} autoComplete="name" /></label>
                <label>Email<input required type="email" value={v.email} onChange={set("email")} autoComplete="email" /></label>
                <label>Phone or WhatsApp<input type="tel" value={v.phone} onChange={set("phone")} autoComplete="tel" /></label>
                <input className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set("website")} />
              </fieldset>}
            </motion.div>
          </AnimatePresence>
        )}
        {error && <p className="error" role="alert">{error}</p>}
        {state !== "done" && <div className="nav">
          {step > 0 && <button type="button" className="back" onClick={() => setStep(step - 1)}>Back</button>}
          <button className="btn" disabled={state === "sending"}>{step < 2 ? "Continue" : state === "sending" ? "Sending…" : "Send request"}</button>
        </div>}
      </form>
    </section>
  );
}
