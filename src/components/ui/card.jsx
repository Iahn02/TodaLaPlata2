import { cn } from "@/lib/utils"

export function Card({ className, ...props }) {
  return (
    <div
      className={cn("neu-card transition-all duration-300", className)}
      {...props}
    />
  )
}

export function CardHeader({ className, ...props }) {
  return <div className={cn("flex flex-col space-y-1.5 p-5 pb-3", className)} {...props} />
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn("text-sm font-semibold leading-none tracking-tight text-white/55 not-italic", className)}
      style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
      {...props}
    />
  )
}

export function CardDescription({ className, ...props }) {
  return <p className={cn("text-sm text-white/45", className)} {...props} />
}

export function CardContent({ className, ...props }) {
  return <div className={cn("p-5 pt-0", className)} {...props} />
}

export function CardFooter({ className, ...props }) {
  return <div className={cn("flex items-center p-5 pt-0", className)} {...props} />
}
