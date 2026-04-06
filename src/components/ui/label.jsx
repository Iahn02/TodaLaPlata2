import { cn } from "@/lib/utils"

export function Label({ className, ...props }) {
  return (
    <label
      className={cn("text-xs font-medium leading-none text-white/40 peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className)}
      {...props}
    />
  )
}
