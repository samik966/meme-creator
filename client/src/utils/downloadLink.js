export const downloadLink = (blob, filename) => {
  const tempLink = window.document.createElement('a')
  tempLink.style = 'display:none;'
  tempLink.download = filename
  tempLink.href = blob
  document.body.appendChild(tempLink)
  tempLink.click()
  document.body.removeChild(tempLink)
  tempLink.remove()
}
