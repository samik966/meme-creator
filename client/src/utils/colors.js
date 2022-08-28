function componentToHex (c) {
  const hex = c.toString(16)
  return hex.length === 1 ? '0' + hex : hex
}

export function rgbToHex (rgb) {
  if (!rgb) {
    return ''
  }
  const [r, g, b] = rgb.replace(/[^\d,]/g, '').split(',').map(Number)
  return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b)
}

export function hexToRgb (hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

export const colorsNumeric = (hex) => {
  const {r, g, b} = hexToRgb(hex)
  return [r, g, b]
}

export const colors = [
  '#FFFFFF',
  '#EEEEEE',
  '#B2EBF2',
  '#40C4FF',
  '#00BCD4',
  '#18FFFF',
  '#8C9EFF',
  '#B388FF',
  '#9575CD',
  '#5E35B1',
  '#1c00db',
  '#FFCC80',
  '#fa8100',
  '#FF5722',
  '#F48FB1',
  '#FF4081',
  '#e33489',
  '#e60c5f',
  '#F50057',
  '#FF0000',
  '#E6EE9C',
  '#D4E157',
  '#AED581',
  '#80CBC4',
  '#37e3bb',
  '#26A69A',
  '#66BB6A',
  '#41c200',
  '#FFECB3',
  '#FFF176',
  '#FDD835',
  '#FFFF00',
  '#FFEA00',
  '#9E9E9E',
  '#000000'
]
