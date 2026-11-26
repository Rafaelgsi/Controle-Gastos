import type { FiltroCategoria, FiltroTipo } from '../types/financia'

type Props = {
  filtroTipo: FiltroTipo
  filtroCategoria: FiltroCategoria
  onMudarTipo: (tipo: FiltroTipo) => void
  onMudarCategoria: (categoria: FiltroCategoria) => void
}

export function FiltrosTransacao({
  filtroTipo,
  filtroCategoria,
  onMudarTipo,
  onMudarCategoria,
}: Props) {
  return (
    <div className="space-y-2 rounded-lg border bg-white p-3">
      <div className="flex flex-wrap gap-2">
        {(['todos', 'receita', 'despesa'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onMudarTipo(t)}
            className={`rounded-full px-3 py-1 text-xs capitalize ${
              filtroTipo === t ? 'bg-slate-800 text-white' : 'bg-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {(['todas', 'transporte', 'lanche', 'games', 'salario'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => onMudarCategoria(c)}
            className={`rounded-full px-3 py-1 text-xs capitalize ${
              filtroCategoria === c ? 'bg-emerald-600 text-white' : 'bg-slate-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}