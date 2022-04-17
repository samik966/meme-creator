import './Title.scss'

const Title = ({ children }) => {
	return (
		<div className='heading'>
			<h3 className='heading__title'>{children}</h3>
		</div>
	)
}

export default Title
