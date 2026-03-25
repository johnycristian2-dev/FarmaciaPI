export const useCarrinho = () => {
  const carrinho = useState<any[]>('carrinho', () => [])

  const adicionarAoCarrinho = (produto: any, quantidade = 1) => {
    const itemExistente = carrinho.value.find((item) => item.id === produto.id)
    const quantidadeFinal = Math.max(1, quantidade)

    if (itemExistente) {
      itemExistente.quantidade += quantidadeFinal
    } else {
      carrinho.value.push({
        ...produto,
        quantidade: quantidadeFinal,
      })
    }
  }

  const removerDoCarrinho = (id: number) => {
    carrinho.value = carrinho.value.filter((item) => item.id !== id)
  }

  const atualizarQuantidade = (id: number, quantidade: number) => {
    const item = carrinho.value.find((item) => item.id === id)
    if (item) {
      item.quantidade = Math.max(1, quantidade)
    }
  }

  const limparCarrinho = () => {
    carrinho.value = []
  }

  const totalItens = computed(() => {
    return carrinho.value.reduce((acc, item) => acc + item.quantidade, 0)
  })

  const total = computed(() => {
    return carrinho.value.reduce(
      (acc, item) => acc + item.preco * item.quantidade,
      0,
    )
  })

  const freteTotal = computed(() => {
    return carrinho.value.reduce(
      (acc, item) => acc + (item.frete || 0) * item.quantidade,
      0,
    )
  })

  return {
    carrinho: readonly(carrinho),
    adicionarAoCarrinho,
    removerDoCarrinho,
    atualizarQuantidade,
    limparCarrinho,
    totalItens,
    total,
    freteTotal,
  }
}
