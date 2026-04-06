import { useEffect, useState } from 'react'
import { useFinanceStore } from '@/store/useFinanceStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Plus, Trash2, ArrowUpRight, ArrowDownRight, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

function formatCurrency(amount) {
  return new Intl.NumberFormat('es-AR', {
    style: 'currency', currency: 'ARS', maximumFractionDigits: 0
  }).format(amount)
}

const emptyForm = {
  type: 'expense',
  amount: '',
  description: '',
  date: new Date().toISOString().slice(0, 10),
  category_id: '',
  account_id: '',
}

export default function Transactions() {
  const { transactions, categories, accounts, fetchAll, addTransaction, deleteTransaction, loading } = useFinanceStore()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => { fetchAll() }, [])

  const filtered = transactions.filter(t => {
    const matchType = filter === 'all' || t.type === filter
    const matchSearch = !search || (t.description?.toLowerCase().includes(search.toLowerCase()) || t.categories?.name?.toLowerCase().includes(search.toLowerCase()))
    return matchType && matchSearch
  })

  const catFiltered = categories.filter(c => c.type === form.type)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.amount || !form.date) return
    setSaving(true)
    const { error } = await addTransaction({
      type: form.type,
      amount: parseFloat(form.amount),
      description: form.description,
      date: form.date,
      category_id: form.category_id || null,
      account_id: form.account_id || null,
    })
    setSaving(false)
    if (!error) { setOpen(false); setForm(emptyForm) }
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar este movimiento?')) await deleteTransaction(id)
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-1">
        <h1 className="text-3xl text-white/90">Movimientos</h1>
        <Button
          onClick={() => { setForm(emptyForm); setOpen(true) }}
          size="sm"
          className="gap-1.5"
        >
          <Plus size={14} />
          Agregar
        </Button>
      </div>

      {/* Filter pill toggle — inspired by the Dark/Light toggle */}
      <div className="neu-pill flex items-center p-1.5 gap-1 w-fit">
        {[['all', 'Todos'], ['income', 'Ingresos'], ['expense', 'Gastos']].map(([val, label]) => (
          <button
            key={val}
            onClick={() => setFilter(val)}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-250 cursor-pointer",
              filter === val
                ? "bubble-glass text-white/90"
                : "text-white/35 hover:text-white/60"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/28" />
        <Input
          placeholder="Buscar movimiento..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="w-6 h-6 rounded-full border-2 border-white/20 border-t-white/70 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-white/20 text-sm">No hay movimientos.</p>
        </div>
      ) : (
        <ul className="space-y-2">
          {filtered.map(t => (
            <li
              key={t.id}
              className="neu-card-sm flex items-center justify-between px-4 py-3.5 gap-3 hover:brightness-105 transition-all duration-200 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 neu-inset",
                  t.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                )}>
                  {t.type === 'income'
                    ? <ArrowUpRight size={16} />
                    : <ArrowDownRight size={16} />
                  }
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white/85 truncate">
                    {t.description || t.categories?.name || '—'}
                  </p>
                  <p className="text-xs text-white/30 mt-0.5">
                    {new Date(t.date + 'T00:00:00').toLocaleDateString('es-AR')}
                    {t.accounts?.name && <span className="text-white/22"> · {t.accounts.name}</span>}
                    {t.categories?.name && <span className="text-white/22"> · {t.categories.name}</span>}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={cn(
                    "text-sm font-bold",
                    t.type === 'income' ? 'text-emerald-400' : 'text-red-400'
                  )}
                  style={{ fontFamily: 'Inter, system-ui, sans-serif', fontStyle: 'normal' }}
                >
                  {t.type === 'income' ? '+' : '-'}{formatCurrency(Number(t.amount))}
                </span>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-lg neu-inset flex items-center justify-center text-white/28 hover:text-red-400 cursor-pointer"
                  aria-label="Eliminar"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogContent onClose={() => setOpen(false)}>
          <DialogHeader>
            <DialogTitle>Nuevo movimiento</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Type toggle — styled as the Dark/Light toggle concept */}
            <div className="neu-pill flex items-center p-1.5 gap-1">
              {[['expense', '↓ Gasto'], ['income', '↑ Ingreso']].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setForm(f => ({ ...f, type: val, category_id: '' }))}
                  className={cn(
                    "flex-1 py-2 text-sm font-semibold rounded-full transition-all duration-250 cursor-pointer",
                    form.type === val
                      ? val === 'expense'
                        ? "bubble-glass text-red-300"
                        : "bubble-glass text-emerald-300"
                      : "text-white/35 hover:text-white/60"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Amount + Date */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-white/40 text-xs uppercase tracking-wider">Monto</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0"
                  value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/40 text-xs uppercase tracking-wider">Fecha</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-white/40 text-xs uppercase tracking-wider">Descripción</Label>
              <Input
                placeholder="Ej: Supermercado, Netflix..."
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-white/40 text-xs uppercase tracking-wider">Categoría</Label>
                <Select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}>
                  <option value="">Sin categoría</option>
                  {catFiltered.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-white/40 text-xs uppercase tracking-wider">Cuenta</Label>
                <Select value={form.account_id} onChange={e => setForm(f => ({ ...f, account_id: e.target.value }))}>
                  <option value="">Sin cuenta</option>
                  {accounts.map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </Select>
              </div>
            </div>

            <Button type="submit" className="w-full mt-1" disabled={saving}>
              {saving ? 'Guardando...' : 'Guardar movimiento'}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
