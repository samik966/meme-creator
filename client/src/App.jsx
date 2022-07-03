import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Header, Toggle, Loader } from '@/components'
import { useTheme } from '@/useTheme'
import { loadFonts } from '@/utils'

const Gallery = lazy(() => import('@/pages/Gallery/Gallery.jsx'))
const Editor = lazy(() => import('@/pages/Editor/Editor.jsx'))
const MemeCreator = lazy(() => import('@/pages/MemeCreator/MemeCreator.jsx'))
const LayoutTemplates = lazy(() => import('@/pages/LayoutTemplates/LayoutTemplates.jsx'))
const PageNotFound = lazy(() => import('@/pages/PageNotFound/PageNotFound.jsx'))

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
					Meme <br />
					Creator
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
			<Suspense fallback={<Loader />}>
				<Routes>
					<Route path='/' element={<Gallery />} />
					<Route path='/choose-template' element={<LayoutTemplates />} />
					<Route path='/meme-creator' element={<MemeCreator />} />
					<Route path='/editor/:id' element={<Editor />} />
					<Route path="*" element={<PageNotFound />} />
				</Routes>
			</Suspense>
		</>
	)
}

export default App

