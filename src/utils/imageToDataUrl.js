export const imageToDataUrl = (file, cb) => {
  const reader = new FileReader()
  reader.onloadend = () => {
    cb(reader.result)
  }
  reader.readAsDataURL(file)
}
