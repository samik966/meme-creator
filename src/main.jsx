import { StrictMode } from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import { AppContextProvider } from './context/AppContext'
import './reset.css'
ReactDOM.render(
  <StrictMode>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </StrictMode>,
  document.getElementById('root')
)
