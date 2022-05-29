import { useState, useEffect } from 'react'
import { useEditorContext } from '@/context'
import Preview from '../Preview/Preview'
import FloatText from '../FloatText/FloatText'
import { v4 } from 'uuid'

const TextTool = () => {
	const { editRef } = useEditorContext()
	const [inputField, setInputField] = useState([])
	useEffect(() => {
		if (editRef.current) {
			editRef.current.style.cursor = 'text'
			editRef.current.style.position = 'relative'
			editRef.current.style.userDrag = 'none'
		}
	}, [])

	const handleClick = (e) => {
		const rect = e.target.getBoundingClientRect()
		const posX = e.clientX - rect.left
		const posY = e.clientY - rect.top
		const img = editRef.current
		const currentTarget = e.target
		if (img === currentTarget) {
			const id = v4()
			const newInputField = [
				...inputField,
				{ id, x: posX, y: posY, value: 'Enter Your Text' }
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

	const handleInputChange = (value, id) => {
		const newInputField = [...inputField]
		newInputField.forEach((item) => {
			if (item.id === id) {
				item.value = value
			}
		})
		setInputField(newInputField)
	}

	const handleInputBlur = (value, id) => {
		if (value.trim() === '') {
			const newInputField = inputField.filter((item) => item.id !== id)
			setInputField(newInputField)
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
					onInputChange={handleInputChange}
					onInputBlur={handleInputBlur}
					onDragStart={handleDragStart}
				/>
			))}
		</Preview>
	)
}

export default TextTool
