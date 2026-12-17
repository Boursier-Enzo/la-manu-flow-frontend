import { Briefcase, CalendarDays, CheckCircle2, FileText } from "lucide-react";
import { stats } from "@/lib/dashboard-data";

const icons = { briefcase: Briefcase, calendar: CalendarDays, check: CheckCircle2, file: FileText };
const tones = {
  blue: "bg-blue-50 text-brand",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-600",
};

export default function Stats() {
  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => {
        const Icon = icons[s.icon];
        return (
          <article key={s.label} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className={`grid h-[46px] w-[46px] shrink-0 place-items-center rounded-full ${tones[s.tone]}`}>
              <Icon size={20} strokeWidth={1.8} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-muted">{s.label}</p>
              <p className="text-3xl font-bold leading-tight">{s.value}</p>
              {"progress" in s ? (
                <div
                  role="progressbar"
                  aria-valuenow={s.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100"
                >
                  <div className="h-full rounded-full bg-brand" style={{ width: `${s.progress}%` }} />
                </div>
              ) : (
                <p className="text-sm font-semibold text-emerald-700">{s.hint}</p>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}