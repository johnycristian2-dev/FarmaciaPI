export interface Mensagem {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export const useChat = () => {
  const { usuario } = useAuth()
  const mensagens = useState<Mensagem[]>('chat_mensagens', () => [])
  const carregando = useState<boolean>('chat_carregando', () => false)
  const erroAtual = useState<string>('chat_erro', () => '')

  const inicializarChat = () => {
    if (mensagens.value.length === 0) {
      mensagens.value = [
        {
          id: '1',
          role: 'assistant',
          content:
            'Olá! 👋 Bem-vindo à Pills Paradise. Como posso ajudar você hoje? Estou aqui para responder dúvidas sobre pedidos, produtos e entrega.',
          timestamp: new Date(),
        },
      ]
    }
  }

  const enviarMensagem = async (conteudo: string) => {
    if (!conteudo.trim()) return

    erroAtual.value = ''
    const userMsg: Mensagem = {
      id: Date.now().toString(),
      role: 'user',
      content: conteudo,
      timestamp: new Date(),
    }
    mensagens.value.push(userMsg)

    carregando.value = true
    try {
      const resposta = await $fetch<{ resposta: string }>('/api/chat', {
        method: 'POST',
        body: {
          mensagem: conteudo,
          usuarioId: usuario.value?.id ?? null,
          historico: mensagens.value.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        },
      })

      const assistantMsg: Mensagem = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: resposta.resposta,
        timestamp: new Date(),
      }
      mensagens.value.push(assistantMsg)
    } catch (e: any) {
      erroAtual.value = e?.data?.message || 'Erro ao conectar com o suporte'
      console.error('Erro chat:', e)
    } finally {
      carregando.value = false
    }
  }

  const limparChat = () => {
    mensagens.value = []
    inicializarChat()
  }

  return {
    mensagens: readonly(mensagens),
    carregando: readonly(carregando),
    erroAtual: readonly(erroAtual),
    enviarMensagem,
    limparChat,
    inicializarChat,
  }
}
