import { useEffect } from 'react'
import { useFinanceStore } from '@/store/useFinanceStore'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Wallet, TrendingUp, TrendingDown, CreditCard, Banknote } from 'lucide-react'

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0
  }).format(amount)
}

const accountIcons = {
  'Efectivo': Banknote,
  'Banco': Wallet,
  'Tarjeta': CreditCard,
}

const accountIconClass = {
  'Efectivo': 'text-emerald-400',
  'Banco': 'text-white/70',
  'Tarjeta': 'text-blue-400',
}

export default function Accounts() {
  const { accounts, transactions, fetchAll, loading } = useFinanceStore()

  useEffect(() => { fetchAll() }, [])

  const totalBalance = accounts.reduce((s, a) => s + Number(a.balance), 0)

  const getAccountStats = (accountId) => {
    const txs = transactions.filter(t => t.account_id === accountId)
    const income = txs.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0)
    const expense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0)
    return { income, expense, count: txs.length }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-6 h-6 rounded-full border-2 border-white/20 border-t-white/70 animate-spin" />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="pt-1">
        <h1 className="text-3xl text-white/90">Cuentas</h1>
        <p className="text-white/35 text-xs mt-1.5 font-medium uppercase tracking-wider">
          Balance total:{' '}
          <span className="text-white/75 font-bold" style={{ fontStyle: 'normal' }}>
            {formatCurrency(totalBalance)}
          </span>
        </p>
      </div>

      {/* Summary card */}
      <div className="neu-card p-5 relative overflow-hidden glow-white">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/38 text-xs font-medium uppercase tracking-wider mb-2">Balance consolidado</p>
            <p
              className="text-3xl font-bold text-white/90"
              style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
            >
              {formatCurrency(totalBalance)}
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bubble-glass flex items-center justify-center">
            <Wallet size={20} className="text-white/70" />
          </div>
        </div>

        <div className="flex gap-5 mt-4 pt-4 border-t border-white/[0.07]">
          <div className="flex items-center gap-1.5">
            <TrendingUp size={12} className="text-emerald-400" />
            <span
              className="text-emerald-400 text-sm font-semibold"
              style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
            >
              {formatCurrency(transactions.filter(t => t.type === 'income').reduce((s, t) => s + Number(t.amount), 0))}
            </span>
            <span className="text-white/25 text-xs">total ingresos</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingDown size={12} className="text-red-400" />
            <span
              className="text-red-400 text-sm font-semibold"
              style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
            >
              {formatCurrency(transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Number(t.amount), 0))}
            </span>
            <span className="text-white/25 text-xs">total gastos</span>
          </div>
        </div>
      </div>

      {/* Account cards */}
      <div className="grid gap-3">
        {accounts.map(account => {
          const { income, expense, count } = getAccountStats(account.id)
          const Icon = accountIcons[account.name] || Wallet
          const iconColorClass = accountIconClass[account.name] || 'text-white/65'
          const balance = Number(account.balance)

          return (
            <div key={account.id} className="neu-card p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/08 to-transparent" />
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center neu-inset ${iconColorClass}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-white/85 text-sm">{account.name}</p>
                    <p className="text-xs text-white/30 mt-0.5">{count} movimientos</p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className={`text-xl font-bold ${balance >= 0 ? 'text-white/88' : 'text-red-400'}`}
                    style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
                  >
                    {formatCurrency(balance)}
                  </p>
                  <p className="text-xs text-white/25 mt-0.5">{account.currency}</p>
                </div>
              </div>

              <div className="flex gap-4 pt-3 border-t border-white/[0.06]">
                <div className="flex items-center gap-1.5">
                  <TrendingUp size={11} className="text-emerald-400" />
                  <span
                    className="text-emerald-400 text-xs font-semibold"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
                  >
                    {formatCurrency(income)}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <TrendingDown size={11} className="text-red-400" />
                  <span
                    className="text-red-400 text-xs font-semibold"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
                  >
                    {formatCurrency(expense)}
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
