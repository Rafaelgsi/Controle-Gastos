import { useState } from 'react'
import { ResumoFinanceiro } from './components/ResumoFinanceiro'
import { FormTransacao } from './components/FormTransacao'
import { FiltrosTransacao } from './components/FiltrosTransacao'
import { ListaTransacoes } from './components/ListaTransacoes'
import type { FiltroCategoria, FiltroTipo, Transacao } from './types/financia'

export function App() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([
    { id: '1', descricao: 'Bolsa de estágio', valor: 1200, tipo: 'receita', categoria: 'salario' },
    { id: '2', descricao: 'Passe de ônibus', valor: 220, tipo: 'despesa', categoria: 'transporte' },
    { id: '3', descricao: 'Lanche cantina', valor: 25.5, tipo: 'despesa', categoria: 'lanche' },
  ])
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>('todos')
  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas')

  function adicionar(nova: Transacao) {
    setTransacoes((lista) => [...lista, nova])
  }

  function editar(id: string) {
    const atual = transacoes.find((t) => t.id === id)
    if (!atual) return

    const novaDesc = window.prompt('Nova descrição:', atual.descricao)
    if (!novaDesc || novaDesc.trim().length < 3) return

    const novoValor = Number(window.prompt('Novo valor:', String(atual.valor)))
    if (Number.isNaN(novoValor) || novoValor <= 0) return

    setTransacoes((lista) =>
      lista.map((t) =>
        t.id === id ? { ...t, descricao: novaDesc.trim(), valor: novoValor } : t,
      ),
    )
  }

  function remover(id: string) {
    setTransacoes((lista) => lista.filter((t) => t.id !== id))
  }

  const receitas = transacoes
    .filter((t) => t.tipo === 'receita')
    .reduce((soma, t) => soma + t.valor, 0)

  const despesas = transacoes
    .filter((t) => t.tipo === 'despesa')
    .reduce((soma, t) => soma + t.valor, 0)

  const saldo = receitas - despesas

  const visiveis = transacoes.filter((t) => {
    const okTipo = filtroTipo === 'todos' || t.tipo === filtroTipo
    const okCat = filtroCategoria === 'todas' || t.categoria === filtroCategoria
    return okTipo && okCat
  })

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <h1 className="text-2xl font-bold text-slate-800">Controle de Gastos Pessoais</h1>

      <ResumoFinanceiro receitas={receitas} despesas={despesas} saldo={saldo} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div>
          <FormTransacao onAdicionar={adicionar} />
        </div>

        <div className="space-y-4 md:col-span-2">
          <FiltrosTransacao
            filtroTipo={filtroTipo}
            filtroCategoria={filtroCategoria}
            onMudarTipo={setFiltroTipo}
            onMudarCategoria={setFiltroCategoria}
          />

          <ListaTransacoes transacoes={visiveis} onEditar={editar} onRemover={remover} />
        </div>
      </div>
    </main>
  )
}

export default App