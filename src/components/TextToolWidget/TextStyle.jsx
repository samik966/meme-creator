import * as Icon from 'react-icons/all'

const TextStyle = ({ id, childrens, activeField, handleTextToolChange }) => {
	const renderItems = (items, defaultValue) => {
		return (items || []).map((item) => {
			const { key, value, title, icon } = item
			const IconComponent = Icon[icon]
			const currentValue = activeField?.style ? activeField.style[key] : value
			const isActive = value === currentValue
			return (
				<button
					key={title}
					title={title}
					onClick={() => handleTextToolChange(key, value, defaultValue, id)}
					className={`btn-shadow ${isActive ? 'active' : ''}`}
				>
					{icon && <IconComponent />}
					<span>{title}</span>
				</button>
			)
		})
	}

	const renderTextStyles = () => {
		return Object.keys(childrens).map((type) => {
			const { values, value } = childrens[type]
			return (
				<div key={type} className='textStyle__item'>
					{renderItems(values, value)}
				</div>
			)
		})
	}
	return <div className='widget__container'>{renderTextStyles()}</div>
}

export default TextStyle
