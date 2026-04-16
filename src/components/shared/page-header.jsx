import { Button } from "@/components/ui/button";

export function PageHeader({ eyebrow, title, description, actionLabel, onAction }) {
  return (
    <div className="mb-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-500">{eyebrow}</p>
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-slate-400">{description}</p>}
      </div>
      {actionLabel && (
        <Button onClick={onAction} className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
