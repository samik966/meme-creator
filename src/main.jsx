import { StrictMode } from 'react'
import ReactDOM from 'react-dom'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AppContextProvider } from './context/AppContext'
import { EditorContextProvider } from './context/EditorContext'
import './reset.css'
ReactDOM.render(
	<StrictMode>
		<BrowserRouter>
			<AppContextProvider>
				<EditorContextProvider>
					<App />
				</EditorContextProvider>
			</AppContextProvider>
		</BrowserRouter>
	</StrictMode>,
	document.getElementById('root')
)

