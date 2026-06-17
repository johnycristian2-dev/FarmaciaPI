export const useAuth = () => {
  const usuario = useState<any>('usuario', () => {
    if (import.meta.client) {
      const salvo = localStorage.getItem('usuario_sessao')
      if (salvo) return JSON.parse(salvo)
    }
    return null
  })
  const estaAutenticado = computed(() => !!usuario.value)
  const role = computed(() =>
    String(usuario.value?.role || 'CLIENTE').toUpperCase(),
  )
  const isAdmin = computed(() => role.value === 'ADMIN')
  const isGerente = computed(
    () => !!usuario.value && ['GERENTE', 'ADMIN'].includes(role.value),
  )

  const salvarSessao = (user: any) => {
    usuario.value = user
    if (import.meta.client)
      localStorage.setItem('usuario_sessao', JSON.stringify(user))
  }

  const registrar = async (
    name: string,
    email: string,
    senha: string,
    telefone?: string,
  ) => {
    const user = await $fetch('/api/auth/registro', {
      method: 'POST',
      body: { name, email, senha, telefone },
    })
    salvarSessao(user)
    return user
  }

  const login = async (email: string, senha: string) => {
    const user = await $fetch('/api/auth/login', {
      method: 'POST',
      body: { email, senha },
    })
    salvarSessao(user)
    return user
  }

  const logout = () => {
    usuario.value = null
    if (import.meta.client) localStorage.removeItem('usuario_sessao')
  }

  const atualizarPerfil = (dados: any) => {
    if (!usuario.value) throw new Error('Usuário não autenticado')
    usuario.value = { ...usuario.value, ...dados }
    if (import.meta.client)
      localStorage.setItem('usuario_sessao', JSON.stringify(usuario.value))
  }

  const authHeaders = computed(() => {
    if (!usuario.value?.email) return {}
    return {
      'x-user-email': usuario.value.email,
    }
  })

  if (import.meta.client && !usuario.value) {
    const salvo = localStorage.getItem('usuario_sessao')
    if (salvo) {
      try {
        usuario.value = JSON.parse(salvo)
      } catch {
        localStorage.removeItem('usuario_sessao')
      }
    }
  }

  return {
    usuario: readonly(usuario),
    estaAutenticado,
    isAdmin,
    isGerente,
    registrar,
    login,
    logout,
    atualizarPerfil,
    authHeaders,
  }
}
