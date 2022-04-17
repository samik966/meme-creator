
const rotateMapper = {
  rotateLeft: '-90deg',
  rotateRight: '90deg',
  rotateVertical: '180deg',
  rotateHorizontal: '0deg'
}
const RotateTool = ({ imgRef, rotation, tool, preview }) => {
  const value = rotateMapper[tool] ?? 0
  const updatedValue = rotation + value
  return (
    <img ref={imgRef} src={preview} style={{ transform: `rotate(${updatedValue})` }} alt='rotate-image' />
  )
}

export default RotateTool