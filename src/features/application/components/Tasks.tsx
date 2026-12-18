"use client";

import { useState } from "react";
import { Check, FileText } from "lucide-react";
import { tasks as initial } from "@/lib/dashboard-data";

export default function Tasks() {
  const [tasks, setTasks] = useState(initial);
  const done = tasks.filter((t) => t.done).length;

  const toggle = (id: number) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <section className="rounded-2xl border border-line bg-white p-6">
      <h2 className="flex items-center gap-2.5 text-xl font-bold">
        <FileText size={20} className="text-brand" /> Démarches à effectuer
      </h2>
      <p className="mt-1 mb-4 text-sm text-muted" aria-live="polite">
        {done} sur {tasks.length} terminées
      </p>

      <ul className="space-y-3">
        {tasks.map((t) => (
          <li key={t.id}>
            <label className="flex cursor-pointer items-center gap-3.5 py-2.5 text-[15px]">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
                className="peer sr-only"
              />
              <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border-2 border-slate-300 text-white transition-colors peer-checked:border-brand peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                {t.done && <Check size={14} strokeWidth={3} />}
              </span>
              <span className="text-slate-700">{t.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}