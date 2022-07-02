const express = require('express')
const cors = require('cors')
const memeRoutes = require('./modules/meme/meme.routes')
const path = require('path')
const app = express()
const port = process.env.PORT || 8000
require('dotenv').config()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(express.static(path.join(__dirname, 'client/dist')))
console.log(path.join(__dirname, 'client/dist'))
/**
 * ROUTES
 */

app.use('/meme', memeRoutes)

app.all('*', (_req, res) => {
  res.sendFile(
    path.join(__dirname, '../client/dist/index.html')
  )
})
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
