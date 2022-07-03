export { htmlToImage } from './htmlToImage'
export { downloadLink } from './downloadLink'
export { imageToDataUrl } from './imageToDataUrl'
export { urlArrToFile } from './urlToFile'
export { getFiles, addFile, deleteFile, updateFiles } from './database.helper'
export { loadFonts, FONTS } from './fontsLoader'
export { range } from './range'
export { hexToRgb, rgbToHex, colorsNumeric } from './colors'
export { layouts } from './layouts'
export { tools } from './tools'
export { themes } from './themes'
export { default as Icons } from './react-icons'
export const uploadUrl = process.env.REACT_APP_UPLOADS_URL
export const serverUrl = process.env.REACT_APP_SERVER_URL