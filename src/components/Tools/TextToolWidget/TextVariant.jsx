import * as Icon from 'react-icons/all'

const TextVariant = ({ id, childrens, activeField, handleTextToolChange }) => {

	const renderItems = (items, defaultValue) => {
		return (items || []).map((item) => {
			const { key, value, title, icon } = item
			const IconComponent = Icon[icon]
			const isActive = activeField?.style && activeField.style[key] === value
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

	const renderVariantStyles = () => {
		return Object.keys(childrens).map((type) => {
			const { values, value } = childrens[type]
			return renderItems(values, value)
		})
	}
	return <div className='widget__container'>{renderVariantStyles()}</div>
}

export default TextVariant
