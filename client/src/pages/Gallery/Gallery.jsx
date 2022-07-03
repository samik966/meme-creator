import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Lightroom from 'react-lightbox-gallery'
import { Button, Footer, Title } from '@/components'
import { uploadUrl } from '@/utils'
import { axios } from '@/utils/axios.helper'
import './Gallery.scss'

const Gallery = () => {
	const navigate = useNavigate()
	const [memes, setMemes] = useState([])
	const getAllMemes = async () => {
		try {
			const { data } = await axios.get('/')
			if (Array.isArray(data)) {
				setMemes(data)
			}
		} catch (err) {
			console.log('Failed to get memes:', err.message)
		}
	}
	const settings = {
		columnCount: {
			default: 4,
			mobile: 3,
			tab: 4
		},
		mode: window.localStorage.getItem('theme') || 'light'
	}
	const images = memes.map((meme, i) => ({
		src: `${uploadUrl}${meme.image}`,
		desc: `Image ${i + 1}`,
		sub: 'Anonymous'
	}))
	// const renderMemes = () => {
	// 	return memes.map((meme, id) => {
	// 		return (
	// 			<div className='meme-container' key={id}>
	// 				<img
	// 					className='gallery-meme'
	// 					src={`${uploadUrl}${meme.image}`}
	// 					alt={meme.image}
	// 				/>
	// 			</div>
	// 		)
	// 	})
	// }
	useEffect(() => {
		getAllMemes()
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
