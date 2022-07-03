import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AppContextProvider, EditorContextProvider } from '@/context'
import './reset.css'

const rootEl = document.getElementById('root')
const root = createRoot(rootEl)
root.render(
  <BrowserRouter>
    <AppContextProvider>
      <EditorContextProvider>
        <App />
      </EditorContextProvider>
    </AppContextProvider>
  </BrowserRouter>
)
