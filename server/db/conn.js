const { MongoClient } = require('mongodb')

const url = 'mongodb://localhost:27017'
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