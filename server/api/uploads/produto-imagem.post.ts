import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'
import { assertManager } from '../../utils/managerAuth'

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
])

const MIME_EXTENSION_MAP: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/svg+xml': '.svg',
}

export default defineEventHandler(async (event) => {
  await assertManager(event)

  const form = await readMultipartFormData(event)
  const file = form?.find((part) => part.name === 'imagem' && part.filename)

  if (!file || !file.data) {
    throw createError({
      statusCode: 400,
      message: 'Nenhuma imagem foi enviada.',
    })
  }

  if (!ALLOWED_MIME_TYPES.has(file.type || '')) {
    throw createError({
      statusCode: 400,
      message: 'Formato de imagem não suportado.',
    })
  }

  if (file.data.length > MAX_IMAGE_SIZE_BYTES) {
    throw createError({
      statusCode: 400,
      message: 'Imagem maior que 5MB não é permitida.',
    })
  }

  const extensionFromFile = extname(file.filename || '').toLowerCase()
  const extension =
    MIME_EXTENSION_MAP[file.type || ''] || extensionFromFile || '.jpg'

  const filename = `${randomUUID()}${extension}`
  const uploadsDir = join(
    process.cwd(),
    'public',
    'images',
    'products',
    'uploads',
  )

  await mkdir(uploadsDir, { recursive: true })
  await writeFile(join(uploadsDir, filename), file.data)

  return {
    url: `/images/products/uploads/${filename}`,
  }
})
