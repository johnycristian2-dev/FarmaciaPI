export const useAvaliacoes = () => {
  const avaliacoes = useState<any[]>('avaliacoes', () => [])
  const mediasGlobais = useState<
    Record<number, { media: number; total: number }>
  >('medias_globais', () => ({}))

  const getAvaliacoesPorProduto = (produtoId: number) => {
    return avaliacoes.value.filter((a) => a.produtoId === produtoId)
  }

  const carregarMediasGlobais = async () => {
    try {
      const dados = await $fetch<
        { produtoId: number; media: number; total: number }[]
      >('/api/avaliacoes/medias')
      const mapa: Record<number, { media: number; total: number }> = {}
      dados.forEach((d) => {
        mapa[d.produtoId] = { media: d.media, total: d.total }
      })
      mediasGlobais.value = mapa
    } catch {
      // mantém estado atual
    }
  }

  const carregarAvaliacoes = async (produtoId: number) => {
    try {
      const dados = await $fetch<any[]>(`/api/avaliacoes/${produtoId}`)
      const outros = avaliacoes.value.filter((a) => a.produtoId !== produtoId)
      avaliacoes.value = [...outros, ...dados]
    } catch {
      // mantém estado atual em caso de erro
    }
  }

  const adicionarAvaliacao = async (produtoId: number, avaliacao: any) => {
    const { useAuth } = await import('~/composables/useAuth')
    const { usuario } = useAuth()

    if (!usuario.value) {
      throw new Error('Você precisa estar logado para avaliar')
    }

    const nova = await $fetch('/api/avaliacoes', {
      method: 'POST',
      body: {
        produtoId,
        usuarioId: usuario.value.id,
        nomeUsuario: avaliacao.usuario || usuario.value.name,
        rating: avaliacao.rating,
        titulo: avaliacao.titulo,
        comentario: avaliacao.comentario,
      },
    })
    avaliacoes.value.push(nova)
    return nova
  }

  const mediaAvaliacao = (produtoId: number) => {
    const avals = getAvaliacoesPorProduto(produtoId)
    if (avals.length > 0) {
      const soma = avals.reduce((acc, a) => acc + a.rating, 0)
      return Math.round((soma / avals.length) * 10) / 10
    }
    return mediasGlobais.value[produtoId]?.media ?? 0
  }

  const totalAvaliacoes = (produtoId: number) => {
    const local = getAvaliacoesPorProduto(produtoId).length
    if (local > 0) return local
    return mediasGlobais.value[produtoId]?.total ?? 0
  }

  return {
    avaliacoes: readonly(avaliacoes),
    getAvaliacoesPorProduto,
    carregarAvaliacoes,
    carregarMediasGlobais,
    adicionarAvaliacao,
    mediaAvaliacao,
    totalAvaliacoes,
  }
}
