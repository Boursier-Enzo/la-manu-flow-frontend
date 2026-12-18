"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Briefcase, CalendarDays, FileText, LayoutGrid, Search, User } from "lucide-react";
import { user } from "@/lib/dashboard-data";

// Mets un vrai chemin dans href quand la page existe, "#" sinon.
const items = [
  { label: "Tableau de bord", icon: LayoutGrid, href: "/" },
  { label: "Alternance", icon: Search, href: "#" },
  { label: "Mes candidatures", icon: Briefcase, href: "/candidatures" },
  { label: "Documents", icon: FileText, href: "#" },
  { label: "Calendrier", icon: CalendarDays, href: "#" },
  { label: "Notifications", icon: Bell, href: "#" },
  { label: "Mon profil", icon: User, href: "#" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[274px] shrink-0 flex-col bg-navy p-3.5 text-slate-300 lg:flex">
      <div className="flex items-center gap-3 px-3.5 pt-5 pb-14">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-sm font-bold text-white">LM</span>
        <span className="text-xl font-bold text-white">LaManuFlow</span>
      </div>

      <nav className="space-y-1">
        {items.map(({ label, icon: Icon, href }) => {
          const active = href === "/" ? pathname === "/" : href !== "#" && pathname.startsWith(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                active ? "bg-brand font-medium text-white" : "hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={19} strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex items-center gap-3 rounded-2xl bg-white/5 p-3.5">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-semibold text-white">
          {user.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate font-semibold text-white">{user.fullName}</p>
          <p className="truncate text-xs text-slate-400">{user.level}</p>
        </div>
      </div>
    </aside>
  );
}