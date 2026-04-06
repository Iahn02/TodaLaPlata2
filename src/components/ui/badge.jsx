import { cn } from "@/lib/utils"

const variants = {
  default: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  secondary: "bg-white/10 text-white/70 border-white/10",
  destructive: "bg-red-500/20 text-red-400 border-red-500/30",
  success: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  outline: "text-white/60 border-white/20",
}

export function Badge({ className, variant = "default", ...props }) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
