import './Upload.scss'
import defaultImage from '../../assets/images/default.jpeg'
import { useAppContext } from '../../context/AppContext'
const Upload = () => {
  const { file, setFile, setEdit } = useAppContext()
  const handleChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setEdit(true)
      setFile(e.target.files[0])
      e.target.value = ''
    }
  }
  const previewOpacity = file ? '1' : '0.3'
  return (
    <div className='upload'>
      <input onChange={handleChange} className='upload-input' type="file" name="file" id="file" accept="image/*" />
      <label htmlFor="file">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          className="feather feather-upload"
          viewBox="0 0 24 24"
        >
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"></path>
          <path d="M17 8L12 3 7 8"></path>
          <path d="M12 3L12 15"></path>
        </svg>
        <span>&nbsp;Choose</span>
      </label>
      <img style={{ opacity: previewOpacity }} className='upload-preview' src={defaultImage} alt="preview" />
    </div>
  )
}

export default Upload