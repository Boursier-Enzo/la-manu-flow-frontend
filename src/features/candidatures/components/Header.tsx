import { Bell, Search } from "lucide-react";
import { user } from "@/lib/dashboard-data";

export default function Header() {
  return (
    <header className="mb-7 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Bonjour {user.firstName}</h1>
        <p className="mt-1 text-muted">
          {user.dateLabel} · 1 entretien à venir et 2 démarches en attente
        </p>
      </div>

      <div className="flex w-full items-center gap-3 sm:w-auto">
        <label className="flex h-[52px] flex-1 items-center gap-3 rounded-xl border border-line bg-white px-4 text-muted focus-within:ring-2 focus-within:ring-brand/40 sm:w-[548px] sm:flex-none">
          <Search size={19} />
          <input
            type="search"
            placeholder="Rechercher une offre, une entreprise…"
            className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
          />
        </label>
        <button
          aria-label="Notifications"
          className="relative grid h-[52px] w-[52px] place-items-center rounded-xl border border-line bg-white focus-visible:outline-2 focus-visible:outline-brand"
        >
          <Bell size={20} />
          <span className="absolute top-3 right-3.5 h-2 w-2 rounded-full bg-red-600" />
        </button>
      </div>
    </header>
  );
}