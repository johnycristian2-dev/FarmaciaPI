/**
 * Configurações Globais da Aplicação
 * Arquivo centralizado para customizações fáceis
 */

export const appConfig = {
  // Informações da Farmácia
  farmacia: {
    nome: 'Pills Paradise',
    logo: 'PP',
    descricao: 'Sua farmácia online de confiança',
    tagline: 'Medicamentos de qualidade com segurança garantida',
  },

  // Contato
  contato: {
    telefone: '1800-FARMACIA',
    email: 'contato@pillsparadise.com',
    horario: 'Seg-Sex: 9h às 19h',
    endereco: 'Rua Principal, 123 - SP',
  },

  // Configurações de Entrega
  entrega: {
    freteBase: 15.0,
    freteGratis: 100.0, // Frete grátis acima de R$ 100
    diasEstimado: 1,
    raiosAtendimento: 50, // km
  },

  // Configurações de Pagamento
  pagamento: {
    metodos: [
      { id: 'credito', nome: 'Cartão de Crédito', ativo: true },
      { id: 'debito', nome: 'Débito', ativo: true },
      { id: 'pix', nome: 'PIX', ativo: true },
    ],
    taxa_credito: 2.99, // Percentual
    taxa_debito: 0,
  },

  // Validações
  validacao: {
    senhaMinima: 8,
    cpfRequerido: false,
    celularRequerido: true,
    aceitudeTermosRequerida: true,
  },

  // Temas de Cores Disponíveis
  temas: {
    azulPastel: {
      50: '#f0f7fb',
      100: '#e0eff7',
      200: '#c1dfef',
      300: '#a2cfe7',
      400: '#83bfdf',
      500: '#64afd7',
      600: '#5199bf',
      700: '#3d83a7',
      800: '#2a6d8f',
      900: '#1e5577',
    },
  },

  // Configurações de Busca
  busca: {
    debounceMs: 300,
    resultadosMaximos: 20,
    destaqueBuscaAtiva: true,
  },

  // Configurações de Estoque
  estoque: {
    avisoEstoqueBaixo: 10, // Mostrar aviso se menor que isso
    mostrarEstoqueMensagem: true,
  },

  // Analytics (futuro)
  analytics: {
    ativo: false,
    trackingId: null,
  },

  // Redes Sociais
  redesSociais: {
    facebook: 'https://facebook.com/pillsparadise',
    instagram: 'https://instagram.com/pillsparadise',
    twitter: 'https://twitter.com/pillsparadise',
    whatsapp: 'https://wa.me/5511999999999',
  },

  // Apresentação
  apresentacao: {
    mostrarHeroSection: true,
    mostrarTestimonios: false, // Para adicionar depois
    mostrarSobreEmpresa: true,
  },
}

// Utilitários para acessar configurações
export const getConfig = (path: string, defaultValue: any = null) => {
  const keys = path.split('.')
  let valor: any = appConfig

  for (const key of keys) {
    valor = valor?.[key]
    if (valor === undefined) return defaultValue
  }

  return valor
}

// Exemplo de uso:
// getConfig('farmacia.nome')  // 'Pills Paradise'
// getConfig('entrega.freteBase')  // 15.00
// getConfig('contato.email')  // 'contato@pillsparadise.com'
