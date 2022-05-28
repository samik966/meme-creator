import './Button.scss'
const Button = ({
	children,
	onClick,
	style,
	className,
	icon,
	iconPos = 'left'
}) => {
	return (
		<button
			type='button'
			className={`button ${className ?? ''}`}
			onClick={onClick}
			style={style}
		>
			{iconPos === 'left' && icon}
			{children}
			{iconPos === 'right' && icon}
		</button>
	)
}

export default Button
