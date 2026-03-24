export const useProdutos = () => {
  const normalizarTexto = (texto: string) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')

  const produtos = ref([
    {
      id: 1,
      nome: 'Paracetamol 500mg',
      descricao: 'Analgésico e antitérmico eficaz',
      preco: 12.5,
      imagem: '🔵',
      categoria: 'Analgésicos',
      estoque: 45,
      rating: 4.5,
      recomendacoes: 128,
    },
    {
      id: 2,
      nome: 'Dipirona 500mg',
      descricao: 'Eficiente contra dores e febre',
      preco: 8.9,
      imagem: '💊',
      categoria: 'Analgésicos',
      estoque: 60,
      rating: 4.8,
      recomendacoes: 215,
    },
    {
      id: 3,
      nome: 'Vitamina C 1000mg',
      descricao: 'Reforça o sistema imunológico',
      preco: 22.0,
      imagem: '🟡',
      categoria: 'Vitaminas',
      estoque: 38,
      rating: 4.6,
      recomendacoes: 342,
    },
    {
      id: 4,
      nome: 'Omeprazol 20mg',
      descricao: 'Para proteção do estômago',
      preco: 15.75,
      imagem: '🟢',
      categoria: 'Estômago',
      estoque: 52,
      rating: 4.7,
      recomendacoes: 189,
    },
    {
      id: 5,
      nome: 'Antialérgico Loratadina',
      descricao: 'Alívio rápido de alergias',
      preco: 18.5,
      imagem: '🩹',
      categoria: 'Alergias',
      estoque: 41,
      rating: 4.4,
      recomendacoes: 156,
    },
    {
      id: 6,
      nome: 'Complexo B',
      descricao: 'Energia e vitalidade',
      preco: 24.9,
      imagem: '🔴',
      categoria: 'Vitaminas',
      estoque: 35,
      rating: 4.9,
      recomendacoes: 298,
    },
    {
      id: 7,
      nome: 'Ibuprofeno 400mg',
      descricao: 'Anti-inflamatório potente',
      preco: 16.8,
      imagem: '⚪',
      categoria: 'Anti-inflamatórios',
      estoque: 50,
      rating: 4.7,
      recomendacoes: 267,
    },
    {
      id: 8,
      nome: 'Soro Fisiológico',
      descricao: 'Limpeza suave das vias nasais',
      preco: 9.9,
      imagem: '💧',
      categoria: 'Higiene',
      estoque: 72,
      rating: 4.8,
      recomendacoes: 421,
    },
  ])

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

  return {
    produtos: readonly(produtos),
    getProdutoById,
    getProdutosPorCategoria,
    getCategorias,
    buscarProdutos,
  }
}
