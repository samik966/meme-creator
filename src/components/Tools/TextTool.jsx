import React from 'react'
import { useAppContext } from '../../context/AppContext'

const TextTool = () => {
  const { preview } = useAppContext()
  return (
    <img src={preview} alt='rotate-image' />
  )
}

export default TextTool