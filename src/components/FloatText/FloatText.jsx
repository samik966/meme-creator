import './FloatText.scss'
import { useRef } from 'react'
const FloatText = ({ position, onDragStart, onInputChange, onInputBlur }) => {
	const { id, x, y, value } = position
	const inputRef = useRef()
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
      onDragEnd={(e) => e.target.style.backgroundColor = 'transparent'}
		>
			<input
				value={value}
				onChange={(e) => onInputChange(e.target.value, id)}
				onBlur={(e) => onInputBlur(e.target.value, id)}
				className='float-text__input'
				type='text'
			/>
		</div>
	)
}

export default FloatText
