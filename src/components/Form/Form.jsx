import { layouts } from ".."
import { useAppContext } from '../../context/AppContext'
import './Form.scss'

const Form = () => {
  const { template, files } = useAppContext()
  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(e)
    const formData = new FormData()
    formData.append('file[]', files)
  }
  const Layout = layouts[template].component
  return (
    <form className='form' method="post" encType='multipart-formdata' onSubmit={handleSubmit}>
      <Layout />
    </form>
  )
}

export default Form