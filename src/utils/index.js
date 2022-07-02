export { htmlToImage } from './htmlToImage'
export { downloadLink } from './downloadLink'
export { imageToDataUrl } from './imageToDataUrl'
export { urlArrToFile } from './urlToFile'
export { getFiles, addFile, deleteFile, updateFiles } from './database.helper'
export { loadFonts, FONTS } from './fontsLoader'
export { range } from './range'
export { hexToRgb, rgbToHex } from './colors'
export { layouts } from './layouts'
export { tools } from './tools'
export const uploadUrl = import.meta.env.VITE_UPLOADS_URL
export const serverUrl = import.meta.env.VITE_SERVER_URL