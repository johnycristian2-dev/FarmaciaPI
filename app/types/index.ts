/**
 * Tipos TypeScript para a aplicação
 * Defina todos os tipos aqui para melhor type safety
 */

// Produto
export interface Produto {
  id: number
  nome: string
  descricao: string
  preco: number
  frete: number
  vendas: number
  imagem: string
  imagens?: string[]
  categoria: string
  estoque: number
  rating: number
  recomendacoes: number
  ativo?: boolean
  exigeReceita?: boolean
}

// Item no Carrinho
export interface ItemCarrinho extends Produto {
  quantidade: number
}

// Cliente
export interface Cliente {
  nome: string
  email: string
  telefone: string
  endereco: string
  numero: string
  complemento: string
  cep: string
  cidade: string
  estado: string
}

// Método de Pagamento
export interface MetodoPagamento {
  id: 'credito' | 'debito' | 'pix'
  nome: string
}

// Pedido Completo
export interface Pedido {
  id: number
  cliente: Cliente
  itens: ItemCarrinho[]
  total: number
  subtotal: number
  frete: number
  desconto: number
  dataCompra: string
  dataPrevistEntrega: string
  metodoPagamento: 'credito' | 'debito' | 'pix'
  status: 'confirmado' | 'processando' | 'enviado' | 'entregue' | 'cancelado'
  codigoRastreamento?: string
  receitaArquivoUrl?: string | null
  receitaStatus?: 'nao_aplicavel' | 'pendente' | 'aprovada' | 'rejeitada'
  receitaEnviadaEm?: string | null
  receitaValidadaEm?: string | null
}

// Estado de Filtro
export interface FiltrosProdutos {
  busca: string
  categoria: string
  ordenacao:
    | 'nome'
    | 'preco-asc'
    | 'preco-desc'
    | 'rating'
    | 'mais-vendidos'
    | 'melhor-avaliados'
  precoMin?: number
  precoMax?: number
  emEstoque?: boolean
}

// Resposta da API (para futuro)
export interface ResponseAPI<T = any> {
  sucesso: boolean
  dados?: T
  erro?: string
  mensagem?: string
}

// Validação de Formulário
export interface ErroValidacao {
  campo: string
  mensagem: string
}

// Usuário (para futuro - autenticação)
export interface Usuario {
  id: number
  nome: string
  email: string
  role?: 'CLIENTE' | 'GERENTE' | 'ADMIN'
  telefone: string
  dataCadastro: string
  enderecoPrincipal?: Cliente
}

// Cupom de Desconto (futuro)
export interface Cupom {
  codigo: string
  desconto: number // Percentual
  descricao: string
  dataInicio: string
  dataFim: string
  usoMaximo: number
  usoAtual: number
  ativo: boolean
}

// Avaliação de Produto (futuro)
export interface Avaliacao {
  id: number
  produtoId: number
  usuarioId: number
  rating: number
  comentario: string
  dataAvaliacao: string
  util: number
}

// Faixa de Preço
export interface FaixaPreco {
  min: number
  max: number
  label: string
}

// Categoria com Metadata
export interface CategoriaMetadata {
  nome: string
  descricao: string
  ícone: string
  destaque: boolean
}
