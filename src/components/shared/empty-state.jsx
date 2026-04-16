export function EmptyState({ title, description }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center text-center py-12 border-2 border-dashed border-slate-200 rounded-xl">
      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center mb-3">
        <span className="text-slate-400 text-lg">·</span>
      </div>
      <h3 className="font-semibold text-slate-700">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-400">{description}</p>
    </div>
  );
}
