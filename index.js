const express = require('express')
const cors = require('cors')
// const compression = require('compression')
const path = require('path')
const memeRoutes = require('./modules/meme/meme.routes')
const app = express()
const port = process.env.PORT || 8000
require('dotenv').config()
const env = process.env.NODE_ENV
// app.use(compression())
app.use(cors({
  origin: env === 'production' ? 'https://meme-creator-app.herokuapp.com' : 'http://localhost:3000'
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use(express.static(path.join(__dirname, 'client/build')))
/**
 * ROUTES
 */

app.use('/meme', memeRoutes)

app.all('*', (_req, res) => {
  res.sendFile(
    path.join(__dirname, '/client/build/index.html')
  )
})
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
