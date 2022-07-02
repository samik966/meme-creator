const { randomBytes } = require('crypto')
const multer = require('multer')
const path = require('path')
const fs = require('fs')

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    let dir = './uploads'
    fs.stat(dir, (err) => {
      if (err == null) {
        cb(null, dir)
      } else if (err.code == 'ENOENT') {
        fs.mkdir(dir, { recursive: true }, (err) => {
          if (err) {
            throw new Error(err)
          } else {
            cb(null, dir)
          }
        })
      } else {
        console.log('Some other error: ', err.code)
      }
    })
  },
  filename: (_req, file, cb) => {
    const { name, ext } = path.parse(file.originalname)
    const suffix = [name.toLowerCase().split(' ').join('-'), randomBytes(5).toString('hex')].join('-')
    const filename = suffix + ext
    cb(null, filename)
  }
})

const IMAGE_TYPES = ['image/png', 'image/jpg', 'image/jpeg']
const fileFilter = (_req, file, cb) => {
  if (IMAGE_TYPES.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Invalid file type'), false)
  }
}

const fileUpload = multer({ storage, fileFilter, limits: { fileSize: 15728640 } })

module.exports = fileUpload