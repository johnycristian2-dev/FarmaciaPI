# 📖 Guia de Uso - Pills Paradise

## 🚀 Iniciando a Aplicação

### 1. Instalação

```bash
npm install
npm run dev
```

Antes de iniciar, configure no arquivo `.env`:

```bash
DATABASE_URL="postgresql://usuario:senha@localhost:5432/farmacia_pi"
GEMINI_API_KEY="sua-chave-do-google-ai-studio"
```

Abra `http://localhost:3000` no seu navegador.

## 🏪 Funcionalidades Disponíveis

### 1. Explorar Catálogo (Página Home)

**URL**: `http://localhost:3000`

Na página inicial, você pode:

- **Buscar produtos**: Use o campo de busca para encontrar medicamentos por nome ou descrição
- **Filtrar por categoria**: Selecione uma categoria específica (Analgésicos, Vitaminas, etc.)
- **Ordenar resultados**: Ordene por Nome, Preço (menor/maior) ou Avaliação
- **Ver detalhes do produto**: Clique em qualquer card para ver informações completas

### 2. Visualizar Produto Individual

**URL**: `http://localhost:3000/produto/[id]`

Na página de produto você encontra:

- Descrição detalhada
- Preço e disponibilidade
- Avaliação com número de recomendações
- Seletor de quantidade
- Produtos relacionados da mesma categoria
- Botão para adicionar ao carrinho

### 3. Gerenciar Carrinho

**Opção 1**: Clique no ícone do carrinho no topo (badge com número de itens)

**Opção 2**: Na página de produto, clique "Adicionar ao Carrinho"

No modal do carrinho você pode:

- Visualizar todos os itens
- Aumentar/diminuir quantidade
- Remover itens
- Ver o total
- Ir para checkout

### 4. Checkout

**URL**: `http://localhost:3000/checkout`

Preencha:

1. **Dados Pessoais**
   - Nome completo
   - Email
   - Telefone

2. **Endereço de Entrega**
   - Rua
   - Número
   - Complemento
   - CEP
   - Cidade
   - Estado

3. **Método de Pagamento**
   - Cartão de Crédito
   - Débito
   - PIX

4. **Aceitar Termos**
   - Marque a caixa de concordância

5. **Finalizar**
   - Clique em "Finalizar Compra"
   - Uma confirmação será exibida

### 5. Confirmação de Compra

**URL**: `http://localhost:3000/compra-confirmada?id=[numero]`

Você verá:

- Número do pedido
- Data da compra
- Status: Confirmado
- Entrega estimada
- Próximas etapas
- Opções para continuar comprando ou imprimir

### 6. Página Sobre

**URL**: `http://localhost:3000/sobre`

Informações sobre:

- Missão, Visão e Valores
- História da empresa
- Por que escolher Pills Paradise
- Estatísticas
- FAQ
- Contato

## 🛒 Dados Salvos

Todos os dados do carrinho são salvos em **localStorage**:

```javascript
// Carrinho persistente
localStorage.getItem('carrinho')

// Pedidos completos
localStorage.getItem('pedidos')
```

Isso significa que o carrinho persiste mesmo após fechar o navegador!

## 📱 Testar Responsividade

1. Abra o DevTools (F12)
2. Clique em "Toggle device toolbar" (Ctrl+Shift+M)
3. Teste em diferentes tamanhos:
   - **Mobile**: 375x667 (iPhone)
   - **Tablet**: 768x1024 (iPad)
   - **Desktop**: 1920x1080

## 🔧 Estrutura de Composables

### `useProdutos()`

```typescript
const {
  produtos, // Todos os produtos
  getProdutoById, // Buscar produto por ID
  getProdutosPorCategoria, // Filtrar por categoria
  getCategorias, // Obter todas as categorias
  buscarProdutos, // Busca por termo
} = useProdutos()
```

**Exemplo**:

```typescript
const produto = getProdutoById(1)
const analgésicos = getProdutosPorCategoria('Analgésicos')
const resultados = buscarProdutos('Vitamina')
```

### `useCarrinho()`

```typescript
const {
  carrinho, // Array de itens
  totalItens, // Total de itens (número)
  total, // Valor total (número)
  adicionarAoCarrinho, // Adiciona um item
  removerDoCarrinho, // Remove um item
  atualizarQuantidade, // Muda a quantidade
  limparCarrinho, // Esvazia o carrinho
} = useCarrinho()
```

**Exemplo**:

```typescript
adicionarAoCarrinho({
  id: 1,
  nome: 'Paracetamol',
  preco: 12.5,
  imagem: '🔵',
})

atualizarQuantidade(1, 2) // Item ID 1 com quantidade 2
removerDoCarrinho(1)
```

## 📝 Estrutura de Dados

### Produto

```typescript
interface Produto {
  id: number
  nome: string
  descricao: string
  preco: number
  imagem: string // Emoji
  categoria: string
  estoque: number
  rating: number
  recomendacoes: number
}
```

### Item do Carrinho

```typescript
interface ItemCarrinho extends Produto {
  quantidade: number
}
```

### Pedido

```typescript
interface Pedido {
  id: number
  cliente: {
    nome: string
    email: string
    telefone: string
    endereco: string
    numero: string
    complemento: string
    cep: string
    cidade: string
    estado: string
    pagamento: 'credito' | 'debito' | 'pix'
  }
  itens: ItemCarrinho[]
  total: number
  dataCompra: string
}
```

## 🎨 Customizações Fáceis

### Alterar Paleta de Cores

Em `nuxt.config.ts`:

```typescript
colors: {
  pastel: {
    50: '#f0f7fb',
    100: '#e0eff7',
    // ... e assim por diante
  }
}
```

### Adicionar Novo Produto

Em `app/composables/useProdutos.ts`:

```typescript
{
  id: 9,
  nome: 'Novo Medicamento',
  descricao: 'Descrição',
  preco: 29.90,
  imagem: '💊',
  categoria: 'Categoria',
  estoque: 50,
  rating: 4.5,
  recomendacoes: 100
}
```

### Alterar Frete

Em `app/pages/checkout.vue`:

```typescript
const frete = ref(10.0) // Altere o valor
```

## 🧪 Testing Scenarios

### Cenário 1: Compra Simples

1. Ir para home
2. Clicar em "Adicionar" em um produto
3. Clicar no carrinho
4. Ir para checkout
5. Preencher dados
6. Finalizar compra

### Cenário 2: Busca e Filtro

1. Buscar "Vitamina"
2. Selecionar categoria "Vitaminas"
3. Ordenar por preço
4. Adicionar ao carrinho

### Cenário 3: Carrinho Persistente

1. Adicionar itens ao carrinho
2. Fechar o navegador (ou aba)
3. Reabrir
4. Verificar se os itens estão lá

## 📞 Suporte

Para dúvidas sobre a implementação, consulte:

- [Documentação Nuxt](https://nuxt.com)
- [Documentação Vue 3](https://vuejs.org)
- [Documentação Tailwind CSS](https://tailwindcss.com)

## ✨ Dicas de Desenvolvimento

1. **Hot Module Replacement**: Alterações no código são refletidas em tempo real
2. **Vue DevTools**: Instale extensão para debuggar componentes
3. **Tailwind IntelliSense**: Use extensão VSCode para autocompletar classes
4. **TypeScript**: Pronto para adicionar tipos em todos os arquivos

Bom desenvolvimento! 🚀
