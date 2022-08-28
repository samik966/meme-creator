import { axios } from '@/utils/axios.helper'

export const getAllMemes = async () => {
  return new Promise((resolve, reject) => {
    try {
      axios.get('/').then((res) => resolve(res.data))
    } catch (err) {
      console.log('Failed to get memes:', err.message)
      reject(err.message)
    }
  })
}
