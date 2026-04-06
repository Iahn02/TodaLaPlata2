import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ArrowLeftRight, Wallet, LogOut } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Inicio' },
  { to: '/transacciones', icon: ArrowLeftRight, label: 'Movimientos' },
  { to: '/cuentas', icon: Wallet, label: 'Cuentas' },
]

export function Layout({ children }) {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen relative">
      {/* Subtle background orb */}
      <div className="orb w-[500px] h-[500px] top-[-150px] left-[-100px]"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)' }}
      />

      {/* Desktop sidebar */}
      <nav className="hidden sm:flex fixed left-0 top-0 bottom-0 w-60 glass-nav border-r flex-col p-5 gap-1 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8 px-3 pt-2">
          <div className="w-8 h-8 rounded-xl bubble-glass flex items-center justify-center">
            <Wallet size={14} className="text-white/80" />
          </div>
          <span
            className="text-base font-bold text-white/90"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontStyle: 'italic' }}
          >
            TodaLaPlata
          </span>
        </div>

        {/* Nav items */}
        <div className="flex flex-col gap-1">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 px-2 py-2 rounded-2xl text-sm font-medium transition-all duration-250 cursor-pointer",
                  isActive
                    ? "text-white/95"
                    : "text-white/38 hover:text-white/65"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <div className={cn(
                    "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-250 shrink-0",
                    isActive
                      ? "bubble-glass text-white"
                      : "text-white/38"
                  )}>
                    <Icon size={17} />
                  </div>
                  <span className="text-sm">{label}</span>
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* User & Sign out */}
        <div className="mt-auto pt-4 border-t border-white/7">
          {user && (
            <div className="flex items-center gap-2.5 px-2 mb-3">
              {user.user_metadata?.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt=""
                  className="w-8 h-8 rounded-full"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs text-white/60">
                  {user.email?.[0]?.toUpperCase()}
                </div>
              )}
              <span className="text-xs text-white/50 truncate">
                {user.user_metadata?.full_name || user.email}
              </span>
            </div>
          )}
          <button
            onClick={signOut}
            className="flex items-center gap-3 px-2 py-2 rounded-2xl text-sm font-medium text-white/38 hover:text-white/65 transition-all duration-250 cursor-pointer w-full"
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0">
              <LogOut size={17} />
            </div>
            <span className="text-sm">Cerrar sesión</span>
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main className="relative z-10 pb-28 sm:pb-8 sm:pl-60 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 py-8">
          {children}
        </div>
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 sm:hidden z-40 px-4 pb-4 pt-0">
        <div className="neu-pill flex items-center px-2 py-2">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="flex-1 flex flex-col items-center gap-1 cursor-pointer"
            >
              {({ isActive }) => (
                <>
                  <div className={cn(
                    "w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-250",
                    isActive ? "bubble-glass text-white" : "text-white/35"
                  )}>
                    <Icon size={20} />
                  </div>
                  <span className={cn(
                    "text-[10px] font-medium transition-colors duration-250",
                    isActive ? "text-white/80" : "text-white/28"
                  )}>
                    {label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
