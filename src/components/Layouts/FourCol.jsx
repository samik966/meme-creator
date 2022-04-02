import React from 'react'
import Upload from '../Upload/Upload'

const FourCol = () => {
  return (
    <div className='layoutContainer'>
    <div className="col-1">
      <Upload />
    </div>
    <div className="col-2">
      <Upload />
    </div>
    <div className="col-3">
      <Upload />
    </div>
    <div className="col-4">
      <Upload />
    </div>
  </div>
  )
}

export default FourCol