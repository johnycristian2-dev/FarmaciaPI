import { resolveProductImage } from '~/utils/produtoImagem'

export const useProdutos = () => {
  const normalizarTexto = (texto: string) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const produtos = useState<any[]>('produtos_catalogo', () => [
    {
      id: 1,
      nome: 'Paracetamol 500mg',
      descricao: 'Analgésico e antitérmico eficaz',
      preco: 12.5,
      frete: 4.5,
      vendas: 730,
      imagem: resolveProductImage({ nome: 'Paracetamol 500mg' }),
      categoria: 'Analgésicos',
      estoque: 45,
      rating: 4.5,
      recomendacoes: 128,
      exigeReceita: false,
    },
    {
      id: 2,
      nome: 'Dipirona 500mg',
      descricao: 'Eficiente contra dores e febre',
      preco: 8.9,
      frete: 4,
      vendas: 1280,
      imagem: resolveProductImage({ nome: 'Dipirona 500mg' }),
      categoria: 'Analgésicos',
      estoque: 60,
      rating: 4.8,
      recomendacoes: 215,
      exigeReceita: false,
    },
    {
      id: 3,
      nome: 'Vitamina C 1000mg',
      descricao: 'Reforça o sistema imunológico',
      preco: 22.0,
      frete: 5.5,
      vendas: 890,
      imagem: resolveProductImage({ nome: 'Vitamina C 1000mg' }),
      categoria: 'Vitaminas',
      estoque: 38,
      rating: 4.6,
      recomendacoes: 342,
      exigeReceita: false,
    },
    {
      id: 4,
      nome: 'Omeprazol 20mg',
      descricao: 'Para proteção do estômago',
      preco: 15.75,
      frete: 4.8,
      vendas: 640,
      imagem: resolveProductImage({ nome: 'Omeprazol 20mg' }),
      categoria: 'Estômago',
      estoque: 52,
      rating: 4.7,
      recomendacoes: 189,
      exigeReceita: false,
    },
    {
      id: 5,
      nome: 'Antialérgico Loratadina',
      descricao: 'Alívio rápido de alergias',
      preco: 18.5,
      frete: 5,
      vendas: 510,
      imagem: resolveProductImage({ nome: 'Antialérgico Loratadina' }),
      categoria: 'Alergias',
      estoque: 41,
      rating: 4.4,
      recomendacoes: 156,
      exigeReceita: false,
    },
    {
      id: 6,
      nome: 'Complexo B',
      descricao: 'Energia e vitalidade',
      preco: 24.9,
      frete: 6,
      vendas: 420,
      imagem: resolveProductImage({ nome: 'Complexo B' }),
      categoria: 'Vitaminas',
      estoque: 35,
      rating: 4.9,
      recomendacoes: 298,
      exigeReceita: false,
    },
    {
      id: 7,
      nome: 'Ibuprofeno 400mg',
      descricao: 'Anti-inflamatório potente',
      preco: 16.8,
      frete: 4.7,
      vendas: 970,
      imagem: resolveProductImage({ nome: 'Ibuprofeno 400mg' }),
      categoria: 'Anti-inflamatórios',
      estoque: 50,
      rating: 4.7,
      recomendacoes: 267,
      exigeReceita: false,
    },
    {
      id: 8,
      nome: 'Soro Fisiológico',
      descricao: 'Limpeza suave das vias nasais',
      preco: 9.9,
      frete: 3.5,
      vendas: 1540,
      imagem: resolveProductImage({ nome: 'Soro Fisiológico' }),
      categoria: 'Higiene',
      estoque: 72,
      rating: 4.8,
      recomendacoes: 421,
      exigeReceita: false,
    },
  ])

  const carregandoProdutos = useState<boolean>(
    'produtos_carregando',
    () => false,
  )
  const produtosCarregados = useState<boolean>(
    'produtos_carregados',
    () => false,
  )

  const carregarProdutos = async (opcoes?: {
    includeInactive?: boolean
    headers?: Record<string, string>
    force?: boolean
  }) => {
    if (carregandoProdutos.value) return
    if (
      produtosCarregados.value &&
      !opcoes?.force &&
      !opcoes?.includeInactive
    ) {
      return
    }

    carregandoProdutos.value = true
    try {
      const query = opcoes?.includeInactive ? '?includeInactive=1' : ''
      const lista = await $fetch<any[]>(`/api/produtos${query}`, {
        headers: opcoes?.headers,
      })
      produtos.value = lista
      if (!opcoes?.includeInactive) {
        produtosCarregados.value = true
      }
    } catch (error) {
      console.warn('Nao foi possivel carregar produtos da API:', error)
    } finally {
      carregandoProdutos.value = false
    }
  }

  const getProdutoById = (id: number) => {
    return produtos.value.find((p) => p.id === id)
  }

  const getProdutosPorCategoria = (categoria: string) => {
    return produtos.value.filter((p) => p.categoria === categoria)
  }

  const getCategorias = () => {
    return [...new Set(produtos.value.map((p) => p.categoria))]
  }

  const buscarProdutos = (termo: string) => {
    const termoNormalizado = normalizarTexto(termo.trim())
    if (!termoNormalizado) return produtos.value

    return produtos.value.filter(
      (p) =>
        normalizarTexto(p.nome).includes(termoNormalizado) ||
        normalizarTexto(p.descricao).includes(termoNormalizado),
    )
  }

  const criarProduto = async (
    dados: Record<string, any>,
    headers: Record<string, string>,
  ) => {
    await $fetch('/api/produtos', {
      method: 'POST',
      headers,
      body: dados,
    })
    await carregarProdutos({ includeInactive: true, headers, force: true })
  }

  const atualizarProduto = async (
    id: number,
    dados: Record<string, any>,
    headers: Record<string, string>,
  ) => {
    await $fetch(`/api/produtos/${id}`, {
      method: 'PATCH',
      headers,
      body: dados,
    })
    await carregarProdutos({ includeInactive: true, headers, force: true })
  }

  const inativarProduto = async (
    id: number,
    headers: Record<string, string>,
  ) => {
    await $fetch(`/api/produtos/${id}`, {
      method: 'DELETE',
      headers,
    })
    await carregarProdutos({ includeInactive: true, headers, force: true })
  }

  return {
    produtos: readonly(produtos),
    carregarProdutos,
    carregandoProdutos: readonly(carregandoProdutos),
    getProdutoById,
    getProdutosPorCategoria,
    getCategorias,
    buscarProdutos,
    criarProduto,
    atualizarProduto,
    inativarProduto,
  }
}
