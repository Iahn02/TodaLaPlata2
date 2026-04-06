import { cn } from "@/lib/utils"

const variants = {
  default: [
    "text-white/90 font-semibold",
    "bg-[#42464f]",
    "shadow-[4px_4px_10px_rgba(0,0,0,0.45),_-3px_-3px_7px_rgba(255,255,255,0.07)]",
    "border border-white/08",
    "hover:shadow-[6px_6px_14px_rgba(0,0,0,0.5),_-4px_-4px_10px_rgba(255,255,255,0.08)]",
    "active:shadow-[inset_3px_3px_8px_rgba(0,0,0,0.45),_inset_-2px_-2px_5px_rgba(255,255,255,0.05)]",
  ].join(' '),
  destructive: [
    "bg-[#42464f] text-red-400 border border-red-500/20",
    "shadow-[4px_4px_10px_rgba(0,0,0,0.4),_-3px_-3px_7px_rgba(255,255,255,0.06)]",
    "hover:text-red-300",
    "active:shadow-[inset_3px_3px_8px_rgba(0,0,0,0.45),_inset_-2px_-2px_5px_rgba(255,255,255,0.05)]",
  ].join(' '),
  outline: [
    "bg-transparent text-white/75 border border-white/12",
    "hover:bg-white/5 hover:text-white/90",
  ].join(' '),
  secondary: [
    "bg-[#33363e] text-white/70 border border-white/06",
    "shadow-[inset_3px_3px_7px_rgba(0,0,0,0.4),_inset_-2px_-2px_5px_rgba(255,255,255,0.04)]",
    "hover:text-white/85",
  ].join(' '),
  ghost: "hover:bg-white/8 text-white/60 hover:text-white/85 border-0",
  success: [
    "text-white/90 font-semibold",
    "bg-[#42464f]",
    "shadow-[4px_4px_10px_rgba(0,0,0,0.45),_-3px_-3px_7px_rgba(255,255,255,0.07)]",
    "border border-emerald-500/15",
    "hover:border-emerald-400/25",
    "active:shadow-[inset_3px_3px_8px_rgba(0,0,0,0.45),_inset_-2px_-2px_5px_rgba(255,255,255,0.05)]",
  ].join(' '),
}

const sizes = {
  default: "h-10 px-5 py-2",
  sm: "h-8 rounded-xl px-4 text-xs",
  lg: "h-12 rounded-2xl px-8 text-base",
  icon: "h-10 w-10",
}

export function Button({ className, variant = "default", size = "default", ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm transition-all duration-200 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20",
        "disabled:pointer-events-none disabled:opacity-40 active:scale-[0.97]",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
}
