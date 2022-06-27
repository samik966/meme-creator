import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Editor, Gallery, MemeCreator, LayoutTemplates } from '@/pages'
import { Header, Toggle } from '@/components'
import { useTheme } from '@/useTheme'
import { loadFonts } from '@/utils'
import '@/sass/style.scss'
function App() {
	const { theme, toggleTheme } = useTheme()
	useEffect(() => {
		loadFonts()
	}, [])

	return (
		<>
			<Header>
				<Header.Title>
					<Header.Logo />
					Meme <br/>Creator
				</Header.Title>
				<Header.Nav>
					<Header.Nav.Item to='/'>Gallery</Header.Nav.Item>
					<Header.Nav.Item to='/choose-template'>Create Meme</Header.Nav.Item>
					<Toggle
						on='BsMoonStarsFill'
						off='BsSun'
						active={theme === 'dark'}
						onClick={toggleTheme}
					/>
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

