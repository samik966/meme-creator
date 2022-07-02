const express = require('express')
const app = express()
const port = 8000
const cors = require('cors')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/uploads', express.static('uploads'))

/**
 * ROUTES
 */

app.use('/meme', require('./meme/meme.routes'))

app.all('*', (req, res, next) => {
  res.send('404 Not Found')
})
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
