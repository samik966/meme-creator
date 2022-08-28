import { NavLink as RNavLink } from 'react-router-dom'

const NavLink = ({ to, children }) => {
	return (
		<div className='navbar-item'>
			<RNavLink to={to}>{children}</RNavLink>
		</div>
	)
}

export default NavLink
