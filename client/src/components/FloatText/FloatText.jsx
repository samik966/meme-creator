import { useDrag } from '@use-gesture/react'
import { Icons } from '@/utils'
import { useEditorContext } from '@/context'

import './FloatText.scss'
const FloatText = ({
	field,
	onInputChange,
	onInputBlur,
	onHandleFocus,
	onInputDelete,
	handleDrag
}) => {
	const { id, x, y, value, style } = field
	const { previewRef } = useEditorContext()

	const bind = useDrag((state) => handleDrag(state), {
		from: [x, y],
		bounds: previewRef,
		filterTaps: true
	})

	return (
		<div
			className='float-text'
			{...bind(id)}
			style={{
				transform: `translate(${x}px, ${y}px)`
			}}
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

			<button className='float-text__drag' data-html2canvas-ignore="true">
				<Icons.FiMove color='red' />
			</button>
			<button className='float-text__close' onClick={() => onInputDelete(id)} data-html2canvas-ignore="true">
				<Icons.FiX />
			</button>
		</div>
	)
}

export default FloatText
