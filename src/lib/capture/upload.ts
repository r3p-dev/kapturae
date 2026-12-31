import { objectUrl } from '$lib/storage/blobs'

export const UPLOAD_ACCEPT =
  'image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif'
export const UPLOAD_MAX_MB = 20
export const UPLOAD_MIN_SIDE = 600
export const UPLOAD_MAX_MP = 50

const MAX_BYTES = UPLOAD_MAX_MB * 1024 * 1024
const LONG_SIDE = 2560
const JPEG_QUALITY = 0.92
const TYPES = /^image\/(jpeg|png|heic|heif)$/
const EXTENSIONS = /\.(jpe?g|png|hei[cf])$/i
const HEIC = /(^image\/hei[cf]$)|(\.hei[cf]$)/i

export type UploadProblem = 'format' | 'size' | 'small' | 'large' | 'heic' | 'unreadable'

export class UploadRejected extends Error {
  constructor(readonly problem: UploadProblem) {
    super(problem)
  }
}

export function isImageFile(file: File) {
  return TYPES.test(file.type) || EXTENSIONS.test(file.name)
}

/** Scales an image bitmap down to the upload limit and encodes it as a JPEG object URL. */
async function encodePhoto(bitmap: ImageBitmap) {
  const { width, height } = bitmap
  const scale = Math.min(1, LONG_SIDE / Math.max(width, height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)

  const context = canvas.getContext('2d')
  if (!context) {
    throw new UploadRejected('unreadable')
  }

  context.imageSmoothingQuality = 'high'
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, 'image/jpeg', JPEG_QUALITY),
  )
  if (!blob) {
    throw new UploadRejected('unreadable')
  }

  return objectUrl(blob)
}

/** Validates an uploaded photo file, decodes it respecting EXIF orientation, and returns an object URL. */
export async function importPhoto(file: File) {
  if (!isImageFile(file)) {
    throw new UploadRejected('format')
  }

  if (file.size > MAX_BYTES) {
    throw new UploadRejected('size')
  }

  let bitmap: ImageBitmap
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' })
  } catch {
    throw new UploadRejected(HEIC.test(file.type) || HEIC.test(file.name) ? 'heic' : 'unreadable')
  }

  try {
    const { width, height } = bitmap
    if (Math.min(width, height) < UPLOAD_MIN_SIDE) {
      throw new UploadRejected('small')
    }

    if (width * height > UPLOAD_MAX_MP * 1_000_000) {
      throw new UploadRejected('large')
    }

    return await encodePhoto(bitmap)
  } finally {
    bitmap.close()
  }
}

export function droppedFiles(event: DragEvent) {
  return [...(event.dataTransfer?.files ?? [])]
}
