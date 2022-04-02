import { canvasPreview } from "./canvasPreview"

function toBlob(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob(resolve)
  })
}

export async function imagePreview( image, crop, file) {
  const canvas = document.createElement('canvas')
  canvasPreview(image, canvas, crop)
  const blob = await toBlob(canvas)
  const { type, name } = file
  const newFile = new File([blob], name, { type })
  return newFile
}
