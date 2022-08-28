const express = require('express')
const fileUpload = require('../../middlewares/upload')
const { getAllMemes, addMeme } = require('./meme.controller')
const router = express.Router()

router.get('/', getAllMemes)
router.post('/add', fileUpload.single('image'), addMeme)

module.exports = router