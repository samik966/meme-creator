import { Select } from '@/components'

const FontStyle = ({ id, childrens, activeField, handleTextToolChange }) => {
	const renderItems = (items, key) => {
		return items.map((option) => {
			const style = key === 'fontFamily' ? { fontFamily: option } : {}
			const newOption =
				key === 'fontSize' ? option.toString().concat('px') : option
			return {
				value: newOption,
				style: style
			}
		})
	}

	const renderFontStyles = () => {
		return Object.keys(childrens).map((type) => {
			const { key, value, values } = childrens[type]
			const currentValue = activeField?.style ? activeField.style[type] : value
			return (
				<Select
					key={key}
					values={renderItems(values, key)}
					onChange={(e) =>
						handleTextToolChange(key, e.target.value, value, id)
					}
					currentValue={currentValue}
				/>
			)
		})
	}

	return <div className='fontStyle__container'>{renderFontStyles()}</div>
}

export default FontStyle
