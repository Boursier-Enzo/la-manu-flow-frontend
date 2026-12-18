import { CircleCheck, Calendar, Clock, MessageSquare } from "lucide-react";
import type { Candidature, FooterKind } from "@/lib/applications-data";

const footerStyle: Record<FooterKind, { icon: typeof Clock; className: string }> = {
  relance: { icon: Calendar, className: "text-muted" },
  interview: { icon: Clock, className: "font-semibold text-brand" },
  success: { icon: CircleCheck, className: "font-semibold text-emerald-700" },
  feedback: { icon: MessageSquare, className: "text-muted" },
};

export default function CandidatureCard({ item }: { item: Candidature }) {
  const { icon: FooterIcon, className } = footerStyle[item.footer.kind];

  return (
    <article
      className={`rounded-xl bg-white p-3.5 shadow-[0_1px_2px_rgba(20,32,64,0.06)] ${
        item.highlighted ? "border-2 border-brand" : "border border-line"
      }`}
    >
      <p className="flex items-center gap-2 text-sm text-muted">
        <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: item.color }} />
        <span className="truncate">{item.company}</span>
      </p>
      <h3 className="mt-2 text-base leading-snug font-semibold">{item.title}</h3>
      <p className={`mt-3 flex items-center gap-2 text-sm ${className}`}>
        <FooterIcon size={15} />
        {item.footer.text}
      </p>
    </article>
  );
}