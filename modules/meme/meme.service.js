const { ObjectId } = require('mongodb')
const { connect } = require('../../db/conn')


const findAll = async () => {
  const db = await connect()
  const meme = await db.collection('gallery').find({}).toArray()
  return meme
}

const create = async (image) => {
  const db = await connect()
  const meme = await db.collection('gallery').insertOne(image)
  return meme
}

module.exports = {
  findAll,
  create
}