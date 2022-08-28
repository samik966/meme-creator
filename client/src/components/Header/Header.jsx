import HeaderLogo from './HeaderLogo'
import './Header.scss'

const Header = ({ children, title }) => {
	const [title1, title2] = title.split(' ')
	return (
		<div className='header'>
			<h1 className='header__title'>
				<HeaderLogo />
				<span>{title1} <br />{title2}</span>
			</h1>
			{children}
		</div>
	)
}

export default Header
