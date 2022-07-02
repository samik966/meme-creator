import html2canvas from 'html2canvas'


export const htmlToImage = async (htmlElement, mime = 'image/png') => {
  const canvas = await html2canvas(htmlElement)
  const image = canvas.toDataURL(mime, 1.0)
  return image
}