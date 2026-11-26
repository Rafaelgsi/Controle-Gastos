import { useState, type FormEvent } from 'react'
import type { Categoria, TipoTransacao, Transacao } from '../types/financia'

type Props = {
  onAdicionar: (transacao: Transacao) => void
}

export function FormTransacao({ onAdicionar }: Props) {
  const [descricao, setDescricao] = useState('')
  const [valor, setValor] = useState('')
  const [tipo, setTipo] = useState<TipoTransacao>('despesa')
  const [categoria, setCategoria] = useState<Categoria>('lanche')
  const [erro, setErro] = useState('')

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const valorNumero = Number(valor)

    if (descricao.trim().length < 3) {
      setErro('A descrição precisa ter pelo menos 3 letras.')
      return
    }

    if (Number.isNaN(valorNumero) || valorNumero <= 0) {
      setErro('O valor deve ser maior que zero.')
      return
    }

    onAdicionar({
      id: crypto.randomUUID(),
      descricao: descricao.trim(),
      valor: valorNumero,
      tipo,
      categoria,
    })

    setDescricao('')
    setValor('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-lg border bg-white p-4">
      <h2 className="font-bold text-slate-800">Nova transação</h2>

      {erro && <p className="text-sm text-red-600">{erro}</p>}

      <div>
        <label className="block text-sm text-slate-600">Descrição</label>
        <input
          type="text"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Ex.: Passe de ônibus"
          className="mt-1 w-full rounded border px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm text-slate-600">Valor (R$)</label>
        <input
          type="number"
          step="0.01"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="0.00"
          className="mt-1 w-full rounded border px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm text-slate-600">Categoria</label>
        <select
          value={categoria}
          onChange={(e) => setCategoria(e.target.value as Categoria)}
          className="mt-1 w-full rounded border px-3 py-2 text-sm"
        >
          <option value="transporte">Transporte</option>
          <option value="lanche">Lanche</option>
          <option value="games">Games</option>
          <option value="salario">Salário</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTipo('receita')}
          className={`flex-1 rounded border py-2 text-sm font-medium ${
            tipo === 'receita' ? 'bg-emerald-600 text-white' : 'bg-slate-100'
          }`}
        >
          Receita
        </button>
        <button
          type="button"
          onClick={() => setTipo('despesa')}
          className={`flex-1 rounded border py-2 text-sm font-medium ${
            tipo === 'despesa' ? 'bg-red-600 text-white' : 'bg-slate-100'
          }`}
        >
          Despesa
        </button>
      </div>

      <button
        type="submit"
        className="w-full rounded bg-emerald-600 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
      >
        Adicionar
      </button>
    </form>
  )
}