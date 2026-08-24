import { Award } from "lucide-react";

export type CertificationItem = {
  title: string;
  issuer: string;
  year: string;
};

export function CertificationCard({ item }: { item: CertificationItem }) {
  return (
    <article className="flex items-start justify-between gap-4 rounded-3xl border border-[#dfeaf6] bg-[#f8fbff] p-6 shadow-[0_10px_22px_rgba(15,23,42,0.02)]">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4ff] text-[#1f6feb]" aria-hidden="true">
          <Award className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-[#1d2433]">{item.title}</h3>
          <p className="mt-1 text-sm text-[#5d6d7d]">{item.issuer}</p>
        </div>
      </div>
      <time className="shrink-0 rounded-full bg-[#edf4ff] px-3 py-1 text-xs font-semibold text-[#1f6feb]">
        {item.year}
      </time>
    </article>
  );
}