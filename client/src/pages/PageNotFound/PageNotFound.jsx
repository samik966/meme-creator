import React from 'react'
import errorImage from '@/assets/images/error404.png'
import './PageNotFound.scss'
const PageNotFound = () => {
  return (
    <div className='error-container'>
      <img src={errorImage} alt='404' />
    </div>
  )
}

export default PageNotFound