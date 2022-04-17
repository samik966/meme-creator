import { Route, Routes } from 'react-router-dom'
import { Gallery, MemeGenerator, Templates, Editor } from '@/pages'
import { Header } from '@/components'
import './sass/style.scss'
function App() {
	return (
		<>
			<Header>
				<Header.Title>Meme Generator</Header.Title>
				<Header.Nav>
					<Header.Nav.Item to='/'>View Gallery</Header.Nav.Item>
					<Header.Nav.Item to='/choose-template'>Create Meme</Header.Nav.Item>
				</Header.Nav>
			</Header>
			<Routes>
				<Route path='/' element={<Gallery />} />
				<Route path='/choose-template' element={<Templates />} />
				<Route path='/meme-generator' element={<MemeGenerator />} />
				<Route path='/editor/:id' element={<Editor />} />
			</Routes>
		</>
	)
}

export default App

