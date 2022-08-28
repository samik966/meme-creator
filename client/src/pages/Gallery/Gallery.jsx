import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Lightroom from 'react-lightbox-gallery'
import { Button, Footer, Title } from '@/components'
import { getAllMemes } from '@/services/getAllMemes'
import { uploadUrl } from '@/utils'
import './Gallery.scss'

const Gallery = () => {
	const navigate = useNavigate()
	const [memes, setMemes] = useState([])

	const settings = {
		columnCount: {
			default: 4,
			mobile: 3,
			tab: 4
		},
		mode: window.localStorage.getItem('theme') || 'light'
	}
	const images = useMemo(
		() =>
			memes.map((meme, i) => ({
				src: `${uploadUrl}${meme.image}`,
				desc: `Image ${i + 1}`,
				sub: 'Anonymous'
			})),
		[memes]
	)

	useEffect(() => {
		getAllMemes().then((data) => setMemes(data))
	}, [])
	return (
		<>
			<Title>Gallery</Title>
			<div className='gallery-container'>
				<Lightroom images={images} settings={settings} />
			</div>
			<Footer>
				<Button
					className='btn-secondary anim-float btn-text-invert'
					style={{ letterSpacing: '0.2rem' }}
					onClick={() => navigate('/choose-template')}
				>
					Create Your Own Meme
				</Button>
			</Footer>
		</>
	)
}

export default Gallery
