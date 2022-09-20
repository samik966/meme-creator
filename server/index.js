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
  origin: env === 'production' ? process.env.CLIENT_URL : 'http://localhost:3000'
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

/**
 * ROUTES
 */
app.get('/', (req, res) => {
  res.send('Welcome to Meme Creator App <a target="_blank" href="https://memeapp.vercel.app">Meme App</a>')
})
app.use('/meme', memeRoutes)

// app.all('*', (_req, res) => {
//   res.sendFile(
//     path.join(__dirname, '/client/build/index.html')
//   )
// })
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
