import { Briefcase } from "lucide-react";
import { searchSummary } from "@/lib/dashboard-data";

export default function SearchSummary() {
  return (
    <section className="rounded-2xl border border-line bg-white p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2.5 text-xl font-bold">
          <Briefcase size={20} className="text-brand" /> Résumé de ma recherche
        </h2>
        <a href="#" className="text-sm font-semibold text-brand hover:underline">Voir le suivi</a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {searchSummary.map((s) => (
          <div key={s.label} className="rounded-xl bg-page px-4 py-3">
            <div className="flex items-center justify-between text-sm text-muted">
              {s.label}
              <span className={`h-2 w-2 rounded-full ${s.dot}`} />
            </div>
            <p className="text-2xl font-bold">{s.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}