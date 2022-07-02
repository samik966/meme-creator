const { MongoClient } = require('mongodb')
require('dotenv').config()
const url = process.env.MONGO_URI
const dbName = 'meme'

const client = new MongoClient(url, { useNewUrlParser: true })

let dbConnection
module.exports = {
  connect: async () => {
    if (dbConnection) return dbConnection
    await client.connect()
    dbConnection = client.db(dbName)
    return dbConnection
  }
}