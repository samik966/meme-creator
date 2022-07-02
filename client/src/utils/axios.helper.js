import axios from 'axios'
import { serverUrl } from '@/utils'

const instance = axios.create({
  baseURL: serverUrl,
  headers: {
    'Content-Type': 'application/json'
  }
})

export {
  instance as axios
} 