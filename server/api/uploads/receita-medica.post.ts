import { randomUUID } from 'node:crypto'
import { mkdir, writeFile } from 'node:fs/promises'
import { extname, join } from 'node:path'

const MAX_RECEITA_SIZE_BYTES = 7 * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
])

const MIME_EXTENSION_MAP: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'application/pdf': '.pdf',
}

export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event)
  const file = form?.find((part) => part.name === 'receita' && part.filename)

  if (!file || !file.data) {
    throw createError({
      statusCode: 400,
      message: 'Nenhuma receita médica foi enviada.',
    })
  }

  if (!ALLOWED_MIME_TYPES.has(file.type || '')) {
    throw createError({
      statusCode: 400,
      message: 'Envie a receita em JPG, PNG, WEBP ou PDF.',
    })
  }

  if (file.data.length > MAX_RECEITA_SIZE_BYTES) {
    throw createError({
      statusCode: 400,
      message: 'A receita médica deve ter no máximo 7MB.',
    })
  }

  const extensionFromFile = extname(file.filename || '').toLowerCase()
  const extension =
    MIME_EXTENSION_MAP[file.type || ''] || extensionFromFile || '.pdf'

  const filename = `${randomUUID()}${extension}`
  const uploadsDir = join(process.cwd(), 'public', 'uploads', 'prescricoes')

  await mkdir(uploadsDir, { recursive: true })
  await writeFile(join(uploadsDir, filename), file.data)

  return {
    url: `/uploads/prescricoes/${filename}`,
    filename: file.filename,
  }
})
