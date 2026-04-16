export function LoadingState({ label = "Loading..." }) {
  return (
    <div className="flex min-h-40 items-center justify-center rounded-3xl border border-dashed bg-white/70">
      <p className="text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
