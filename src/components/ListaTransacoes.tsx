import type { Transacao } from '../types/financia'

type Props = {
  transacoes: Transacao[]
  onEditar: (id: string) => void
  onRemover: (id: string) => void
}

const formatarMoeda = (valor: number) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor)

export function ListaTransacoes({ transacoes, onEditar, onRemover }: Props) {
  if (transacoes.length === 0) {
    return (
      <p className="rounded-lg border bg-white p-6 text-center text-sm text-slate-500">
        Nenhuma transação encontrada.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {transacoes.map((t) => (
        <li
          key={t.id}
          className="flex items-center justify-between rounded-lg border bg-white p-3"
        >
          <div>
            <p className="font-medium text-slate-800">{t.descricao}</p>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
              {t.categoria}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`font-semibold ${
                t.tipo === 'receita' ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {t.tipo === 'receita' ? '+ ' : '- '}
              {formatarMoeda(t.valor)}
            </span>

            <button
              type="button"
              onClick={() => onEditar(t.id)}
              className="text-xs text-blue-600 hover:underline"
            >
              Editar
            </button>

            <button
              type="button"
              onClick={() => onRemover(t.id)}
              className="text-xs text-red-600 hover:underline"
            >
              Remover
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}