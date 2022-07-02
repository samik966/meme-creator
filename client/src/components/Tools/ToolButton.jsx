import * as Icons from 'react-icons/all'

const ToolButton = ({ tool, activeTool, handleClick, className }) => {
	const { id, icon, title } = tool
	const IconComponent = Icons[icon]
	const isActive = id === activeTool
	const classNames = `tools__container__item ${isActive ? 'active' : ''} ${className ?? ''}`
	return (
		<button
			onClick={handleClick}
			className={classNames}
		>
			<p title={title} className='tools__container__item__icon' type='button'>
				{icon && <IconComponent />}
			</p>
			<small>{title}</small>
		</button>
	)
}

export default ToolButton
