import { prisma } from '../../utils/prisma'
import { assertManager } from '../../utils/managerAuth'
import {
  resolveProductImage,
  resolveProductImages,
} from '../../../app/utils/produtoImagem'

const CATALOGO_INICIAL = [
  {
    nome: 'Paracetamol 500mg',
    descricao: 'Analgésico e antitérmico eficaz',
    preco: 12.5,
    frete: 4.5,
    vendas: 730,
    imagem: resolveProductImage({ nome: 'Paracetamol 500mg' }),
    categoria: 'Analgésicos',
    estoque: 45,
    rating: 4.5,
    recomendacoes: 128,
  },
  {
    nome: 'Dipirona 500mg',
    descricao: 'Eficiente contra dores e febre',
    preco: 8.9,
    frete: 4,
    vendas: 1280,
    imagem: resolveProductImage({ nome: 'Dipirona 500mg' }),
    categoria: 'Analgésicos',
    estoque: 60,
    rating: 4.8,
    recomendacoes: 215,
  },
  {
    nome: 'Vitamina C 1000mg',
    descricao: 'Reforça o sistema imunológico',
    preco: 22,
    frete: 5.5,
    vendas: 890,
    imagem: resolveProductImage({ nome: 'Vitamina C 1000mg' }),
    categoria: 'Vitaminas',
    estoque: 38,
    rating: 4.6,
    recomendacoes: 342,
  },
  {
    nome: 'Omeprazol 20mg',
    descricao: 'Para proteção do estômago',
    preco: 15.75,
    frete: 4.8,
    vendas: 640,
    imagem: resolveProductImage({ nome: 'Omeprazol 20mg' }),
    categoria: 'Estômago',
    estoque: 52,
    rating: 4.7,
    recomendacoes: 189,
  },
  {
    nome: 'Antialérgico Loratadina',
    descricao: 'Alívio rápido de alergias',
    preco: 18.5,
    frete: 5,
    vendas: 510,
    imagem: resolveProductImage({ nome: 'Antialérgico Loratadina' }),
    categoria: 'Alergias',
    estoque: 41,
    rating: 4.4,
    recomendacoes: 156,
  },
  {
    nome: 'Complexo B',
    descricao: 'Energia e vitalidade',
    preco: 24.9,
    frete: 6,
    vendas: 420,
    imagem: resolveProductImage({ nome: 'Complexo B' }),
    categoria: 'Vitaminas',
    estoque: 35,
    rating: 4.9,
    recomendacoes: 298,
  },
  {
    nome: 'Ibuprofeno 400mg',
    descricao: 'Anti-inflamatório potente',
    preco: 16.8,
    frete: 4.7,
    vendas: 970,
    imagem: resolveProductImage({ nome: 'Ibuprofeno 400mg' }),
    categoria: 'Anti-inflamatórios',
    estoque: 50,
    rating: 4.7,
    recomendacoes: 267,
  },
  {
    nome: 'Soro Fisiológico',
    descricao: 'Limpeza suave das vias nasais',
    preco: 9.9,
    frete: 3.5,
    vendas: 1540,
    imagem: resolveProductImage({ nome: 'Soro Fisiológico' }),
    categoria: 'Higiene',
    estoque: 72,
    rating: 4.8,
    recomendacoes: 421,
  },
]

const garantirCatalogoInicial = async () => {
  const total = await (prisma as any).produto.count()
  if (total > 0) return

  await (prisma as any).produto.createMany({
    data: CATALOGO_INICIAL,
  })

  try {
    const produtos = await (prisma as any).produto.findMany()
    for (const produto of produtos) {
      const imagens = resolveProductImages(produto)
      await (prisma as any).produto.update({
        where: { id: produto.id },
        data: { imagens },
      })
    }
  } catch {
    // Banco sem coluna de galeria ainda aplicada.
  }
}

export default defineEventHandler(async (event) => {
  await garantirCatalogoInicial()

  const query = getQuery(event)
  const incluirInativos = String(query.includeInactive || '') === '1'

  if (incluirInativos) {
    await assertManager(event)
  }

  let produtos: any[] = []
  try {
    produtos = await (prisma as any).produto.findMany({
      where: incluirInativos ? undefined : { ativo: true },
      orderBy: { nome: 'asc' },
    })
  } catch {
    produtos = await (prisma as any).produto.findMany({
      where: incluirInativos ? undefined : { ativo: true },
      orderBy: { nome: 'asc' },
      select: {
        id: true,
        nome: true,
        descricao: true,
        preco: true,
        frete: true,
        vendas: true,
        imagem: true,
        categoria: true,
        estoque: true,
        rating: true,
        recomendacoes: true,
        exigeReceita: true,
        ativo: true,
        criadoEm: true,
        atualizadoEm: true,
      },
    })
  }

  return produtos.map((produto: any) => ({
    ...produto,
    imagens: resolveProductImages(produto),
    imagem: resolveProductImage(produto),
  }))
})
