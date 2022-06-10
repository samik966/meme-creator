import './FloatText.scss'
const FloatText = ({
	field,
	onDragStart,
	onInputChange,
	onInputBlur,
	onHandleFocus
}) => {
	const { id, x, y, value, style } = field
	return (
		<div
			className='float-text'
			style={{
				top: `${y}px`,
				left: `${x}px`,
				cursor: 'move'
			}}
			draggable
			onDragStart={(e) => onDragStart(e, id)}
			onDragEnd={(e) => (e.target.style.backgroundColor = 'transparent')}
		>
			<input
				type='text'
				value={value}
				autoFocus
				style={style}
				onChange={(e) => onInputChange(e, id)}
				onBlur={(e) => onInputBlur(e, id)}
				onFocus={onHandleFocus}
				className='float-text__input'
			/>
		</div>
	)
}

export default FloatText
