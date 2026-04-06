import { cn } from "@/lib/utils"
import { X } from "lucide-react"

export function Dialog({ open, onClose, children }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.15s ease' }}
      />
      <div
        className="relative z-10 w-full sm:max-w-lg"
        style={{ animation: 'slideUp 0.22s ease' }}
      >
        {children}
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(24px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>
    </div>
  )
}

export function DialogContent({ className, children, onClose }) {
  return (
    <div className={cn(
      "glass-strong rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl relative",
      className
    )}>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-5 top-5 w-7 h-7 rounded-full neu-inset flex items-center justify-center text-white/45 hover:text-white/80 transition-colors cursor-pointer"
          aria-label="Cerrar"
        >
          <X size={13} />
        </button>
      )}
      {children}
    </div>
  )
}

export function DialogHeader({ className, ...props }) {
  return <div className={cn("mb-5", className)} {...props} />
}

export function DialogTitle({ className, ...props }) {
  return (
    <h2
      className={cn("text-xl text-white/90", className)}
      {...props}
    />
  )
}
