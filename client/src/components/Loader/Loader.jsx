import loadImage from '@/assets/images/loader.gif'
import './Loader.scss'

const Loader = () => {
	return <div className='loader__container'>
		<img width={64} src={loadImage}alt='loader' />
	</div>
}

export default Loader
