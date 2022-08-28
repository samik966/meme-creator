import { Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header, Toggle, Loader, Navbar, MNavLink } from '@/components'
import { Gallery, Editor, MemeCreator, LayoutTemplates, PageNotFound } from '@/pages'
import { useTheme } from '@/useTheme'
import { loadFonts } from '@/utils'

function App() {
	const { theme, toggleTheme } = useTheme()
	useEffect(() => {
		loadFonts()
	}, [])

	return (
		<>
			<Header title='Meme Creator'>
				<Navbar>
					<MNavLink to='/'>Gallery</MNavLink>
					<MNavLink to='/choose-template'>Create Meme</MNavLink>
					<Toggle
						on='BsMoonStarsFill'
						off='BsSun'
						active={theme === 'dark'}
						onClick={toggleTheme}
					/>
				</Navbar>
			</Header>
			<Suspense fallback={<Loader />}>
				<Routes>
					<Route path='/' element={<Gallery />} />
					<Route path='/choose-template' element={<LayoutTemplates />} />
					<Route path='/meme-creator' element={<MemeCreator />} />
					<Route path='/editor/:id' element={<Editor />} />
					<Route path='*' element={<PageNotFound />} />
				</Routes>
			</Suspense>
		</>
	)
}

export default App

