import './FloatText.scss'
const FloatText = ({
	position,
	onDragStart,
	onInputChange,
	onInputBlur,
	style
}) => {
	console.log('sdfds')

	const { id, x, y, value } = position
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
				className='float-text__input'
			/>
		</div>
	)
}

export default FloatText
