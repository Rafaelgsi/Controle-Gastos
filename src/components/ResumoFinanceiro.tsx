import { formatarMoeda } from '../utils/formatarMoeda'

type Props = {
  receitas: number
  despesas: number
  saldo: number
}

export function ResumoFinanceiro({ receitas, despesas, saldo }: Props) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Receitas</p>
        <p className="mt-1 text-2xl font-bold text-emerald-600">{formatarMoeda(receitas)}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Despesas</p>
        <p className="mt-1 text-2xl font-bold text-rose-600">{formatarMoeda(despesas)}</p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Saldo</p>
        <p
          className={`mt-1 text-2xl font-bold ${
            saldo < 0 ? 'text-red-600' : 'text-slate-900'
          }`}
        >
          {formatarMoeda(saldo)}
        </p>
      </div>
    </section>
  )
}
