import { useEffect } from 'react'
import { useEditorContext } from '@/context'
import Preview from '../Preview/Preview'
import FloatText from '../FloatText/FloatText'
import { v4 } from 'uuid'

const TextTool = () => {
	const { previewRef, inputField, setInputField } = useEditorContext()
	useEffect(() => {
		if (previewRef.current) {
			previewRef.current.style.cursor = 'text'
			previewRef.current.style.position = 'relative'
			previewRef.current.style.userDrag = 'none'
		}
	}, [])

	const handleClick = (e) => {
		const rect = e.target.getBoundingClientRect()
		const posX = e.clientX - rect.left
		const posY = e.clientY - rect.top
		const img = previewRef.current
		const currentTarget = e.target
		if (img === currentTarget) {
			const id = v4()
			const newInputField = [
				...inputField,
				{
					id,
					x: posX,
					y: posY,
					value: 'Enter Your Text',
					focus: true,
					style: { color: '#000000' }
				}
			]
			setInputField(newInputField)
		}
	}

	const handleDragStart = (e, id) => {
		e.dataTransfer.setData('text/plain', id)
		e.target.style.backgroundColor = 'rgba(0, 0, 0, 0.5)'
	}
	const handleDragOver = (e) => {
		const id = e.dataTransfer.getData('text')
		const rect = e.target.getBoundingClientRect()
		const posX = e.clientX - rect.left
		const posY = e.clientY - rect.top
		const field = inputField.find((field) => field.id === id)
		const newField = { ...field, x: posX, y: posY }
		const newInputField = inputField.filter((field) => field.id !== id)
		newInputField.push(newField)
		setInputField(newInputField)
	}

	const handleInputChange = (e, id) => {
		const newInputField = [...inputField]
		newInputField.forEach((item) => {
			if (item.id === id) {
				item.value = e.target.value
			}
		})
		setInputField(newInputField)
	}

	const handleInputBlur = (e, id) => {
		let newInputField = inputField.filter((item) => item.id !== id)
		if (e.target.value.trim() === '') {
			setInputField(newInputField)
		} else {
			const blurredInput = inputField.find((item) => item.id === id)
			if (
				e.relatedTarget &&
				e.relatedTarget.className === 'float-text__input'
			) {
				blurredInput.focus = false
				newInputField = [...newInputField, blurredInput]
				setInputField(newInputField)
			}
		}
	}

	return (
		<Preview
			onClick={handleClick}
			onDragOver={(e) => e.preventDefault()}
			onDrop={handleDragOver}
		>
			{inputField.map((field) => (
				<FloatText
					key={field.id}
					position={field}
					style={field.style}
					onInputChange={handleInputChange}
					onInputBlur={handleInputBlur}
					onDragStart={handleDragStart}
				/>
			))}
		</Preview>
	)
}

export default TextTool
