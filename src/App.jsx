import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Editor, Gallery, MemeCreator, LayoutTemplates } from '@/pages'
import { Header } from '@/components'
import { loadFonts } from './utils'
import './sass/style.scss'
function App() {
	useEffect(() => {
		loadFonts()
	}, [])
	return (
		<>
			<Header>
				<Header.Title>Meme Creator</Header.Title>
				<Header.Nav>
					<Header.Nav.Item to='/'>View Gallery</Header.Nav.Item>
					<Header.Nav.Item to='/choose-template'>Create Meme</Header.Nav.Item>
				</Header.Nav>
			</Header>
			<Routes>
				<Route path='/' element={<Gallery />} />
				<Route path='/choose-template' element={<LayoutTemplates />} />
				<Route path='/meme-creator' element={<MemeCreator />} />
				<Route path='/editor/:id' element={<Editor />} />
			</Routes>
		</>
	)
}

export default App

