import React from 'react'
import Upload from '../Upload/Upload'

const TwoCol = () => {
  return (
    <div className='layoutContainer'>
      <div className="col-1">
        <Upload />
      </div>
      <div className="col-2">
        <Upload />
      </div>
    </div>
  )
}

export default TwoCol