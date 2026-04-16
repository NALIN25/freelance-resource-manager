import { cn } from "@/lib/utils";

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        "flex h-10 w-full rounded-xl border border-white/30 bg-white/35 px-3 py-2 text-sm outline-none backdrop-blur-xl transition placeholder:text-slate-500 focus:ring-2 focus:ring-ring",
        className
      )}
      {...props}
    />
  );
}
