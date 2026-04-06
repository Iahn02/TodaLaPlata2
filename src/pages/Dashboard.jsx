import { useEffect, useMemo } from 'react'
import { useFinanceStore } from '@/store/useFinanceStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts'

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0
  }).format(amount)
}

function getMonthName(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('es-AR', { month: 'short' })
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="neu-card-sm p-3 text-xs space-y-1.5">
      <p className="text-white/50 font-medium uppercase tracking-wider">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="font-semibold">
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const { transactions, accounts, fetchAll, loading } = useFinanceStore()

  useEffect(() => { fetchAll() }, [])

  const now = new Date()
  const currentMonth = now.getMonth()
  const currentYear = now.getFullYear()

  const monthlyTransactions = useMemo(() =>
    transactions.filter(t => {
      const d = new Date(t.date + 'T00:00:00')
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear
    }), [transactions, currentMonth, currentYear])

  const monthlyIncome = useMemo(() =>
    monthlyTransactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0),
    [monthlyTransactions])

  const monthlyExpenses = useMemo(() =>
    monthlyTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0),
    [monthlyTransactions])

  const totalBalance = useMemo(() =>
    accounts.reduce((s, a) => s + Number(a.balance), 0), [accounts])

  const chartData = useMemo(() => {
    const months = {}
    transactions.forEach(t => {
      const key = t.date.slice(0, 7)
      if (!months[key]) months[key] = { month: getMonthName(t.date), income: 0, expense: 0 }
      if (t.type === 'income') months[key].income += Number(t.amount)
      else months[key].expense += Number(t.amount)
    })
    return Object.values(months).slice(-6)
  }, [transactions])

  const recent = transactions.slice(0, 6)

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-white/70 animate-spin" />
        <p className="text-white/35 text-sm">Cargando...</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <p className="text-white/35 text-xs mb-1 font-medium uppercase tracking-widest">
            {now.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </p>
          <h1 className="text-3xl text-white/90">Resumen</h1>
        </div>
        <div className="w-11 h-11 rounded-2xl bubble-glass flex items-center justify-center">
          <Wallet size={18} className="text-white/75" />
        </div>
      </div>

      {/* Balance card */}
      <div className="neu-card p-6 relative overflow-hidden glow-white">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-1 flex items-center gap-1.5">
          <Wallet size={11} /> Balance total
        </p>
        <p className="text-4xl font-bold text-white/92 tracking-tight mt-2"
          style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}>
          {formatCurrency(totalBalance)}
        </p>
        <p className="text-white/25 text-xs mt-3">{accounts.length} cuenta{accounts.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Income / Expense */}
      <div className="grid grid-cols-2 gap-4">
        <div className="neu-card p-4 glow-green">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent" />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg neu-inset flex items-center justify-center">
              <TrendingUp size={13} className="text-emerald-400" />
            </div>
            <span className="text-white/40 text-xs font-medium uppercase tracking-wide">Ingresos</span>
          </div>
          <p className="text-xl font-bold text-emerald-400"
            style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}>
            {formatCurrency(monthlyIncome)}
          </p>
          <p className="text-white/25 text-xs mt-1">este mes</p>
        </div>

        <div className="neu-card p-4 glow-red relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-400/20 to-transparent" />
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg neu-inset flex items-center justify-center">
              <TrendingDown size={13} className="text-red-400" />
            </div>
            <span className="text-white/40 text-xs font-medium uppercase tracking-wide">Gastos</span>
          </div>
          <p className="text-xl font-bold text-red-400"
            style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}>
            {formatCurrency(monthlyExpenses)}
          </p>
          <p className="text-white/25 text-xs mt-1">este mes</p>
        </div>
      </div>

      {/* Chart */}
      {chartData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Últimos 6 meses</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={175}>
              <BarChart data={chartData} barGap={3} barCategoryGap="32%">
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.28)', textTransform: 'capitalize' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{ fill: 'rgba(255,255,255,0.03)', radius: 8 }}
                />
                <Bar dataKey="income" fill="url(#greenGrad)" radius={[6, 6, 2, 2]} name="Ingresos" />
                <Bar dataKey="expense" fill="url(#redGrad)" radius={[6, 6, 2, 2]} name="Gastos" />
                <defs>
                  <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4ade80" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0.4} />
                  </linearGradient>
                  <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f87171" stopOpacity={0.85} />
                    <stop offset="100%" stopColor="#ef4444" stopOpacity={0.4} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {/* Recent transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Últimos movimientos</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {recent.length === 0 ? (
            <p className="text-white/25 text-sm px-5 pb-5">No hay movimientos aún.</p>
          ) : (
            <ul className="divide-y divide-white/[0.04]">
              {recent.map(t => (
                <li key={t.id} className="flex items-center justify-between px-5 py-3.5 gap-3 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 neu-inset ${
                      t.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {t.type === 'income'
                        ? <ArrowUpRight size={15} />
                        : <ArrowDownRight size={15} />
                      }
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white/82 truncate">
                        {t.description || t.categories?.name || '—'}
                      </p>
                      <p className="text-xs text-white/30 mt-0.5">
                        {new Date(t.date + 'T00:00:00').toLocaleDateString('es-AR')}
                        {t.accounts?.name ? ` · ${t.accounts.name}` : ''}
                      </p>
                    </div>
                  </div>
                  <span className={`text-sm font-semibold shrink-0 ${
                    t.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                  }`}
                    style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}>
                    {t.type === 'income' ? '+' : '-'}{formatCurrency(Number(t.amount))}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
