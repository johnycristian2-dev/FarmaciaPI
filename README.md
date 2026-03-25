# 💊 Pills Paradise - Farmácia Online

Um sistema moderno e visual de farmácia online desenvolvido com **Nuxt 4**, **Vue 3** e **Tailwind CSS**. A aplicação oferece uma interface amigável em tons de azul pastel para venda de medicamentos sem receita.

## 🎨 Características

### Design Visual

- **Paleta em Azul Pastel**: Tons suaves e profissionais que transmitem segurança e confiança
- **Interface Responsiva**: Funciona perfeitamente em mobile, tablet e desktop
- **Componentes Reutilizáveis**: Arquitetura modular com Vue 3
- **Animações Suaves**: Transições e efeitos visuais elegantes

### Funcionalidades

#### 🏠 Home/Catálogo

- Listagem completa de medicamentos
- Filtros por categoria
- Busca em tempo real
- Ordenação por nome, preço e avaliação
- Cards informativos com preço, estoque e avaliação

#### 💊 Detalhes do Produto

- Vista detalhada do medicamento
- Informações sobre estoque
- Avaliações e recomendações
- Produtos relacionados
- Seletor de quantidade

#### 🛒 Carrinho de Compras

- Modal com visualização do carrinho
- Atualização de quantidade
- Remoção de itens
- Cálculo de total em tempo real
- Persistência de dados com localStorage

#### 💳 Checkout

- Formulário completo de endereço
- Múltiplos métodos de pagamento (Crédito, Débito, PIX)
- Cálculo de frete
- Aceite de termos e condições
- Confirmação de pedido

#### ✅ Confirmação de Compra

- Detalhes do pedido
- Número de rastreamento
- Próximas etapas da entrega
- Dicas e informações úteis

#### ℹ️ Página Sobre

- Missão, Visão e Valores
- História da empresa
- FAQ com perguntas frequentes
- Canais de atendimento

## 🛠️ Tecnologias Utilizadas

- **Nuxt 4** - Framework Vue moderno com renderização
- **Vue 3** - Framework JavaScript reativo
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool rápido
- **TypeScript** - Pronto para adicionar type safety

## 📦 Estrutura do Projeto

```
app/
├── app.vue                      # Root component
├── layouts/
│   └── default.vue             # Layout padrão com Navbar e Footer
├── pages/
│   ├── index.vue               # Home/Catálogo
│   ├── produto/[id].vue        # Detalhes do produto
│   ├── checkout.vue            # Carrinho e Checkout
│   ├── compra-confirmada.vue   # Confirmação de compra
│   └── sobre.vue               # Página sobre
├── components/
│   ├── Icon.vue                # Componente de ícones SVG
│   ├── Navbar.vue              # Barra de navegação
│   ├── Footer.vue              # Rodapé
│   ├── ProdutoCard.vue         # Card do produto
│   └── CarrinhoModal.vue       # Modal do carrinho
├── composables/
│   ├── useProdutos.ts          # Lógica dos produtos
│   └── useCarrinho.ts          # Gerenciamento do carrinho
└── utils/
    └── formatters.ts           # Funções utilitárias
```

## 🚀 Como Iniciar

### Requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Configurar variáveis de ambiente em .env
# GEMINI_API_KEY="sua-chave-aqui"

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview
```

O servidor estará disponível em `http://localhost:3000`

## 🔑 Variáveis de Ambiente

Crie ou ajuste o arquivo `.env` com:

```bash
DATABASE_URL="postgresql://usuario:senha@localhost:5432/farmacia_pi"
GEMINI_API_KEY="sua-chave-do-google-ai-studio"
APP_BASE_URL="http://localhost:3000"

# SMTP (opcional para emails de confirmação e status)
SMTP_HOST="smtp.seuprovedor.com"
SMTP_PORT="587"
SMTP_USER="seu-usuario-smtp"
SMTP_PASS="sua-senha-smtp"
SMTP_FROM="Pills Paradise <no-reply@seudominio.com>"

# Alternativa quando SMTP estiver bloqueado (recomendado)
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxx"
RESEND_FROM="Pills Paradise <onboarding@resend.dev>"
```

Você pode gerar a chave da Gemini em `https://aistudio.google.com/apikey`.

## 📝 Dados de Exemplo

A aplicação vem com **8 medicamentos de exemplo** em diferentes categorias:

- **Analgésicos**: Paracetamol, Dipirona
- **Vitaminas**: Vitamina C, Complexo B
- **Estômago**: Omeprazol
- **Alergias**: Loratadina
- **Anti-inflamatórios**: Ibuprofeno
- **Higiene**: Soro Fisiológico

Cada produto possui:

- Nome e descrição
- Preço formatado em BRL
- Estoque disponível
- Avaliação (★★★★★)
- Número de recomendações
- Categoria

## 💡 Funcionalidades Principais

### Gerenciamento de Carrinho

- `useCarrinho()` composable gerencia todo o estado do carrinho
- Persistência automática com localStorage
- Operações: adicionar, remover, atualizar quantidade, limpar

### Catálogo de Produtos

- `useProdutos()` composable fornece dados dos medicamentos
- Métodos para busca, filtro por categoria e ordenação
- Dados são readonly (imutáveis)

### Utilitários

- `formatarMoeda()` - Formata valores em BRL
- `formatarData()` - Formata datas em português

## 🎯 Próximas Melhorias

- [ ] Integração com API backend
- [ ] Sistema de autenticação de usuários
- [ ] Histórico de pedidos
- [ ] Avaliações de usuários
- [ ] Sistema de cupons e descontos
- [ ] Integração com gateway de pagamento
- [ ] Rastreamento de pedidos em tempo real
- [ ] Chat de suporte ao cliente
- [ ] Admin panel para gerenciamento de produtos

## 📱 Responsive Design

A aplicação é totalmente responsiva:

- **Mobile**: Layout adaptado com menu hambúrguer
- **Tablet**: Grid ajustado
- **Desktop**: Experiência completa com todos os recursos

## 🎨 Paleta de Cores (Azul Pastel)

```
pastel-50:   #f0f7fb  (Muito claro)
pastel-100:  #e0eff7
pastel-200:  #c1dfef
pastel-300:  #a2cfe7
pastel-400:  #83bfdf
pastel-500:  #64afd7  (Principal)
pastel-600:  #5199bf
pastel-700:  #3d83a7
pastel-800:  #2a6d8f
pastel-900:  #1e5577  (Muito escuro)
```

## 🔐 Segurança

- Validações de formulário no cliente
- Dados de pedidos salvos em localStorage
- Nenhum dado sensível exposto

## 📄 Licença

Este projeto é fornecido como exemplo educacional.

## 👨‍💻 Desenvolvido com ❤️

Pills Paradise - Sua farmácia online de confiança!
