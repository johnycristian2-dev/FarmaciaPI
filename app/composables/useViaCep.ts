export interface EnderecoViaCep {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
}

export function useViaCep() {
  const buscandoCep = ref(false)
  const erroCep = ref('')

  const buscarCep = async (cep: string): Promise<EnderecoViaCep | null> => {
    const cepLimpo = cep.replace(/\D/g, '')

    if (cepLimpo.length !== 8) {
      erroCep.value = 'CEP inválido. Digite 8 números.'
      return null
    }

    buscandoCep.value = true
    erroCep.value = ''

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)

      if (!response.ok) throw new Error('Erro na requisição')

      const dados = await response.json()

      if (dados.erro) {
        erroCep.value = 'CEP não encontrado.'
        return null
      }

      return dados as EnderecoViaCep
    } catch {
      erroCep.value = 'Não foi possível buscar o CEP. Verifique sua conexão.'
      return null
    } finally {
      buscandoCep.value = false
    }
  }

  const limparErroCep = () => {
    erroCep.value = ''
  }

  return { buscarCep, buscandoCep, erroCep, limparErroCep }
}
