"use client";

import { useState } from "react";
import { Columns3, List, Plus } from "lucide-react";
import { columns } from "@/lib/candidatures-data";
import CandidatureCard from "./CandidaturesCard";

type View = "kanban" | "list";

export default function CandidaturesView() {
  const [view, setView] = useState<View>("kanban");

  const toggleClass = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-brand ${
      active ? "bg-navy text-white" : "text-muted hover:text-ink"
    }`;

  return (
    <>
      <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mes candidatures</h1>
          <p className="mt-1 text-muted">Suivi de vos candidatures, de la première relance à la réponse finale</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="inline-flex rounded-xl border border-line bg-white p-1" role="group" aria-label="Affichage">
            <button type="button" aria-pressed={view === "kanban"} onClick={() => setView("kanban")} className={toggleClass(view === "kanban")}>
              <Columns3 size={17} /> Kanban
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")} className={toggleClass(view === "list")}>
              <List size={17} /> Liste
            </button>
          </div>

          <button
            type="button"
            className="inline-flex h-[52px] items-center gap-2.5 rounded-xl bg-brand px-6 font-semibold text-white transition-colors hover:bg-brand/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            <Plus size={19} /> Nouvelle candidature
          </button>
        </div>
      </header>

      {view === "kanban" ? (
        <div className="overflow-x-auto pb-2">
          <div className="grid min-h-[calc(100vh-11rem)] auto-cols-[minmax(230px,1fr)] grid-flow-col gap-4">
            {columns.map((col) => (
              <section key={col.id} className="rounded-2xl bg-column p-3.5">
                <div className="mb-3 flex items-center justify-between gap-2 px-1">
                  <h2 className="truncate text-[15px] font-semibold">{col.label}</h2>
                  <span className="grid h-7 min-w-7 place-items-center rounded-full bg-white px-1 text-sm text-muted">
                    {col.items.length}
                  </span>
                </div>
                <div className="space-y-3">
                  {col.items.map((item) => (
                    <CandidatureCard key={item.id} item={item} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {columns.map((col) => (
            <section key={col.id}>
              <h2 className="mb-2 flex items-center gap-2 text-[15px] font-semibold">
                {col.label}
                <span className="rounded-full bg-white px-2 text-sm font-normal text-muted">{col.items.length}</span>
              </h2>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {col.items.map((item) => (
                  <CandidatureCard key={item.id} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </>
  );
}