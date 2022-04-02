import { useState, lazy } from 'react'
import { NavTabs } from '../components'
const useTabs = ({ navTabs }) => {
  const [active, setActive] = useState(0)

  const renderTabs = () => {
    return (
      <NavTabs>
        {renderTabTitle()}
      </NavTabs>
    )
  }

  const renderTabTitle = () => {
    return navTabs.map((tab, index) => {
      const { icon, title, id } = tab
      const isActive = active === index
      const Icon = icon
      return (
        <NavTabs.Tab key={id} onClick={() => setActive(index)} isActive={isActive}>
          <Icon title={title} />
        </NavTabs.Tab>
      )
    })
  }

  const renderTabContent = () => {
    const activeTab = navTabs.find(tab => tab.id === navTabs[active].id)
    if (!activeTab) return null
    let TabComponent = (() => <div>{`Add component prop to ${activeTab.id}`}</div>)
    if (activeTab.component) {
      const path = activeTab.component
      TabComponent = lazy(() => import(`../pages/${path}.jsx`).catch(error => console.log(error, { mesage: 'Tab Content is imported from `pages` directory having files extension of `.jsx`' })))
    }
    return (
      <NavTabs.Content>
        <TabComponent />
      </NavTabs.Content>
    )
  }
  return { renderTabs, renderTabContent }
}

export default useTabs