import { Button, Footer, Title } from '@/components'
import { useNavigate } from 'react-router-dom'
import './Gallery.scss'

const Gallery = () => {
	const navigate = useNavigate()
	return (
		<div className='gallery'>
			<Title>Gallery</Title>
			<Footer>
				<Button
					className='btn-primary anim-float text-white'
					style={{ letterSpacing: '0.2rem' }}
					onClick={() => navigate('/choose-template')}
				>
					Create Your Own Meme
				</Button>
			</Footer>
		</div>
	)
}

export default Gallery
