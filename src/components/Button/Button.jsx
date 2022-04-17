import './Button.scss'
const Button = ({ children, onClick, style, className }) => {
	return (
		<button type='button' className={`button ${className ?? ''}`} onClick={onClick} style={style}>
			{children}
		</button>
	)
}

export default Button
