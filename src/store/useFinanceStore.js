import { create } from 'zustand'
import { supabase } from '@/lib/supabase/client'

export const useFinanceStore = create((set, get) => ({
  transactions: [],
  categories: [],
  accounts: [],
  loading: false,

  fetchAll: async () => {
    set({ loading: true })
    const [txRes, catRes, accRes] = await Promise.all([
      supabase.from('transactions').select('*, categories(name, icon, color), accounts(name)').order('date', { ascending: false }),
      supabase.from('categories').select('*').order('name'),
      supabase.from('accounts').select('*').order('name'),
    ])
    set({
      transactions: txRes.data || [],
      categories: catRes.data || [],
      accounts: accRes.data || [],
      loading: false,
    })
  },

  addTransaction: async (data) => {
    const { error } = await supabase.from('transactions').insert([data])
    if (!error) await get().fetchAll()
    return { error }
  },

  deleteTransaction: async (id) => {
    const { error } = await supabase.from('transactions').delete().eq('id', id)
    if (!error) await get().fetchAll()
    return { error }
  },

  updateAccountBalance: async (accountId, amount, type) => {
    const account = get().accounts.find(a => a.id === accountId)
    if (!account) return
    const newBalance = type === 'income'
      ? account.balance + amount
      : account.balance - amount
    await supabase.from('accounts').update({ balance: newBalance }).eq('id', accountId)
  },
}))
