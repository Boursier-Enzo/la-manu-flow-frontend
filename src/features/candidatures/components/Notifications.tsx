import { Bell, Briefcase, CheckCircle2, FileText } from "lucide-react";
import { notifications } from "@/lib/dashboard-data";

const icons = { check: CheckCircle2, file: FileText, briefcase: Briefcase };
const tones = {
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-600",
  blue: "bg-blue-50 text-brand",
};

export default function Notifications() {
  return (
    <section className="rounded-2xl border border-line bg-white p-6">
      <h2 className="mb-4 flex items-center gap-2.5 text-xl font-bold">
        <Bell size={20} className="text-brand" /> Dernières notifications
      </h2>
      <ul className="space-y-4">
        {notifications.map((n) => {
          const Icon = icons[n.icon];
          return (
            <li key={n.title} className="flex items-center gap-3.5">
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${tones[n.tone]}`}>
                <Icon size={18} />
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{n.title}</p>
                <p className="truncate text-sm text-muted">{n.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}