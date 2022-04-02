import 'react-image-crop/dist/ReactCrop.css'
import ReactCrop, { centerCrop, makeAspectCrop } from 'react-image-crop'
import { useAppContext } from '../../context/AppContext'

function centerAspectCrop(mediaWidth, mediaHeight) {
  return centerCrop(
    makeAspectCrop(
      {
        unit: '%',
        width: 90,
      },
      mediaWidth,
      mediaHeight,
    )
  )
}
const CropTool = ({ imgRef, setCompleteCrop, crop, setCrop }) => {
  const { preview,  } = useAppContext()

  const onImageLoaded = (e) => {
    const { width, height } = e.currentTarget
    setCrop(centerAspectCrop(width, height))
  }

  return (
    <>
      <ReactCrop crop={crop} onChange={(_, c) => setCrop(c)} onComplete={(c) => setCompleteCrop(c)}>
        <img ref={imgRef} src={preview} alt='crop-image' onLoad={onImageLoaded} />
      </ReactCrop>
    </>
  )
}

export default CropTool