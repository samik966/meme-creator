import { Suspense } from 'react'
import { Header } from './components'
import { useAppContext } from './context/AppContext'
import useTabs from './hooks/useTabs'
import EditPage from './pages/EditPage'
import { navTabs } from './utils/navTabs'
function App() {
  const { renderTabs, renderTabContent } = useTabs(navTabs)
  const { edit } = useAppContext()
  return (
    <>
      <div className="appContainer">
        <Header />
        <Suspense fallback={<div>Loading...</div>}>
          {!edit && renderTabContent()}
          {edit && <EditPage />}
        </Suspense>
        {renderTabs()}
      </div>
    </>
  )
}

export default App
