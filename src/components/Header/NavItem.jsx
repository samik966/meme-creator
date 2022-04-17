import { NavLink } from 'react-router-dom'

const NavItem = ({ to, children }) => {
	return (
		<div className='header__nav-item'>
			<NavLink to={to}>{children}</NavLink>
		</div>
	)
}

export default NavItem
