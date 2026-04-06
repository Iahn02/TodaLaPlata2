import { cn } from "@/lib/utils"

export function Input({ className, type, ...props }) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-xl px-3 py-2 text-sm text-white/88 placeholder:text-white/28",
        "bg-[#33363e] border border-black/25",
        "shadow-[inset_4px_4px_10px_rgba(0,0,0,0.42),inset_-3px_-3px_7px_rgba(255,255,255,0.05)]",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/15 focus-visible:border-white/20",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}
