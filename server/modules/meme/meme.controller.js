const memeService = require('./meme.service')
const getAllMemes = async (_req, res) => {
  try {
    const allMemes = await memeService.findAll()
    res.status(200).send(allMemes)
  } catch(err) {
    console.log(err)
  }
}


const addMeme = async (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded')
  }
  const { filename } = req.file
  const newMeme = await memeService.create({image: filename})
  res.status(201).send(newMeme)
}

module.exports = {
  getAllMemes,
addMeme}
