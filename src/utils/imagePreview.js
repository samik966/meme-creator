import { canvasPreview } from "./canvasPreview"

function toBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob(resolve)
  })
}

export async function imagePreview( image, crop) {
  const canvas = document.createElement('canvas')
  canvasPreview(image, canvas, crop)
  const blob = await toBlob(canvas)
  const newFile = new File([blob], 'name', { type: 'image/png' })
  return newFile
}
