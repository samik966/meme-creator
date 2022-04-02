import './Heading.scss'
const Heading = ({ children }) => {
  return (
    <div className='headingContainer'>
      <h3 className='heading'>{children}</h3>
    </div>
  )
}

export default Heading