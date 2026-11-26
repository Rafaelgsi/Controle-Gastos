export type TipoTransacao = 'receita' | 'despesa'

export type Categoria = 'transporte' | 'lanche' | 'games' | 'salario'

export type Transacao = {
  id: string
  descricao: string
  valor: number
  tipo: TipoTransacao
  categoria: Categoria
}

export type FiltroTipo = 'todos' | TipoTransacao
export type FiltroCategoria = 'todas' | Categoria