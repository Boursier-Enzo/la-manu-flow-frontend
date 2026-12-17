import { CalendarDays, Clock, MapPin } from "lucide-react";
import { deadlines } from "@/lib/dashboard-data";

const badge = {
  blue: "bg-blue-50 text-brand",
  amber: "bg-amber-50 text-amber-700",
  green: "bg-emerald-50 text-emerald-700",
};
const tag = {
  blue: "bg-blue-50 text-brand",
  amber: "bg-amber-100 text-amber-700",
  green: "bg-emerald-50 text-emerald-700",
};

export default function Deadlines() {
  return (
    <section className="rounded-2xl border border-line bg-white p-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2.5 text-xl font-bold">
          <CalendarDays size={20} className="text-brand" /> Prochaines échéances
        </h2>
        <a href="#" className="text-sm font-semibold text-brand hover:underline">Voir le calendrier</a>
      </div>

      <ul className="divide-y divide-line">
        {deadlines.map((d) => {
          const Meta = d.metaIcon === "clock" ? Clock : MapPin;
          return (
            <li key={d.title} className="flex items-center gap-4 py-3">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-xl font-bold ${badge[d.tone]}`}>
                {d.day}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{d.title}</p>
                <p className="flex items-center gap-1.5 text-sm text-muted">
                  <Meta size={13} /> {d.meta}
                </p>
              </div>
              <span className={`rounded-full px-3.5 py-1 text-sm font-semibold ${tag[d.tone]}`}>{d.tag}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}