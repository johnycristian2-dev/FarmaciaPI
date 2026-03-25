export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return

  const { usuario, isGerente } = useAuth()

  if (!usuario.value && import.meta.client) {
    const salvo = localStorage.getItem('usuario_sessao')
    if (salvo) {
      try {
        const estadoUsuario = useState<any>('usuario')
        estadoUsuario.value = JSON.parse(salvo)
      } catch {
        localStorage.removeItem('usuario_sessao')
      }
    }
  }

  if (!usuario.value) {
    return navigateTo('/login')
  }

  if (!isGerente.value) {
    return navigateTo('/')
  }
})
