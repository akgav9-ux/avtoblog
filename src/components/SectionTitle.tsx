import { ArrowRight } from "lucide-react";

export default function SectionTitle({ title, link }: { title: string; link?: string }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="h-7 w-1.5 rounded-full bg-brand-500" />
        <h2 className="text-[24px] font-extrabold tracking-tight text-ink-900">{title}</h2>
      </div>
      {link && (
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="flex shrink-0 items-center gap-1 text-[14.5px] font-extrabold text-brand-500 transition hover:text-brand-600"
        >
          {link} <ArrowRight size={16} strokeWidth={2.5} />
        </a>
      )}
    </div>
  );
}
