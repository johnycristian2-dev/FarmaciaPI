const DEFAULT_PRODUCT_IMAGE = '/images/products/default-medicine.svg'

const PRODUCT_IMAGE_MAP = [
  {
    terms: ['paracetamol'],
    image: '/images/products/paracetamol-500mg.svg',
  },
  {
    terms: ['dipirona'],
    image: '/images/products/dipirona-500mg.svg',
  },
  {
    terms: ['vitamina c', 'vitamina-c', 'ascorbico'],
    image: '/images/products/vitamina-c-1000mg.svg',
  },
  {
    terms: ['omeprazol'],
    image: '/images/products/omeprazol-20mg.svg',
  },
  {
    terms: ['loratadina', 'antialergico', 'antialergico'],
    image: '/images/products/loratadina.svg',
  },
  {
    terms: ['complexo b', 'vitamina b'],
    image: '/images/products/complexo-b.svg',
  },
  {
    terms: ['ibuprofeno'],
    image: '/images/products/ibuprofeno-400mg.svg',
  },
  {
    terms: ['soro fisiologico', 'soro fisiologico', 'nasal'],
    image: '/images/products/soro-fisiologico.svg',
  },
] as const

const CATEGORY_IMAGE_MAP: Record<string, string> = {
  analgesicos: '/images/products/paracetamol-500mg.svg',
  vitaminas: '/images/products/complexo-b.svg',
  estomago: '/images/products/omeprazol-20mg.svg',
  alergias: '/images/products/loratadina.svg',
  'anti-inflamatorios': '/images/products/ibuprofeno-400mg.svg',
  higiene: '/images/products/soro-fisiologico.svg',
}

const normalizeText = (value?: string | null) =>
  String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

export const getDefaultProductImage = () => DEFAULT_PRODUCT_IMAGE

export const isProductImageUrl = (value?: string | null) => {
  const trimmed = String(value || '').trim()
  return /^(https?:\/\/|\/|data:image\/)/i.test(trimmed)
}

const sanitizeImageList = (value: unknown) => {
  if (!Array.isArray(value)) return []

  return value
    .map((item) => String(item || '').trim())
    .filter((item) => isProductImageUrl(item))
}

const dedupeImages = (images: string[]) => {
  const seen = new Set<string>()
  return images.filter((image) => {
    if (seen.has(image)) return false
    seen.add(image)
    return true
  })
}

const resolveFallbackImage = (input: {
  nome?: string | null
  categoria?: string | null
}) => {
  const normalizedName = normalizeText(input.nome)
  const normalizedCategory = normalizeText(input.categoria)

  const byName = PRODUCT_IMAGE_MAP.find((item) =>
    item.terms.some((term) => normalizedName.includes(normalizeText(term))),
  )

  if (byName) {
    return byName.image
  }

  if (normalizedCategory in CATEGORY_IMAGE_MAP) {
    return CATEGORY_IMAGE_MAP[normalizedCategory]
  }

  return DEFAULT_PRODUCT_IMAGE
}

export const resolveProductImages = (input: {
  imagem?: string | null
  imagens?: unknown
  nome?: string | null
  categoria?: string | null
}): string[] => {
  const images = sanitizeImageList(input.imagens)
  const mainImage = isProductImageUrl(input.imagem)
    ? String(input.imagem).trim()
    : ''

  const merged = dedupeImages([...(mainImage ? [mainImage] : []), ...images])

  if (merged.length > 0) {
    return merged
  }

  return [resolveFallbackImage(input)]
}

export const resolveProductImage = (input: {
  imagem?: string | null
  imagens?: unknown
  nome?: string | null
  categoria?: string | null
}): string => {
  return resolveProductImages(input)[0] || DEFAULT_PRODUCT_IMAGE
}
