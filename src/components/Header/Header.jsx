import Nav from './Nav'
import NavItem from './NavItem'
import HeaderTitle from './HeaderTitle'
import './Header.scss'

const Header = ({ children }) => {
	return <div className='header'>{children}</div>
}
Header.Title = HeaderTitle
Header.Nav = Nav
Header.Nav.Item = NavItem

export default Header
