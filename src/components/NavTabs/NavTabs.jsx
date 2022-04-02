import Tab from './Tab'
import './NavTabs.scss'
import Content from './Content'

const NavTabs = ({ children, ...restProps }) => {
  return (
    <div className='nav-tabs'>
      {children}
    </div>
  )
}

NavTabs.Tab = Tab
NavTabs.Content = Content
export default NavTabs