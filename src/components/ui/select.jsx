import { cn } from "@/lib/utils"

export function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        "flex h-10 w-full rounded-xl px-3 py-2 text-sm text-white/88",
        "bg-[#33363e] border border-black/25 appearance-none",
        "shadow-[inset_4px_4px_10px_rgba(0,0,0,0.42),inset_-3px_-3px_7px_rgba(255,255,255,0.05)]",
        "transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/15 focus-visible:border-white/20",
        "disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",
        className
      )}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.35)' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
      }}
      {...props}
    >
      {children}
    </select>
  )
}
