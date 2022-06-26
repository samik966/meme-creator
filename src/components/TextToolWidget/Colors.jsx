const Colors = ({ id, childrens, activeField, handleTextToolChange }) => {
	const renderItems = (key, items, defaultValue) => {
		const currentColor = activeField?.style
			? activeField.style.color
			: defaultValue
		return items.map((color, index) => {
			const isActive = color === currentColor
			return (
				<div
					key={index}
					className={`color-icon ${isActive ? 'active' : ''}`}
					style={{ backgroundColor: color }}
					onClick={() => handleTextToolChange(key, color, defaultValue, id)}
				/>
			)
		})
	}
	const renderColorStyles = () => {
		return Object.keys(childrens).map((type) => {
			const { key, values, value } = childrens[type]
			return renderItems(key, values, value)
		})
	}

	return <div className='widget__container colors_container'>{renderColorStyles()}</div>
}

export default Colors
