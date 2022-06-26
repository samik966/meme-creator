import { useEffect } from 'react'
import { useEditorContext } from '@/context'
import Preview from '../Preview/Preview'
import FloatText from '../FloatText/FloatText'
import { v4 } from 'uuid'
const TextTool = () => {
	const { previewRef, inputField, setInputField, setFocusInput } =
		useEditorContext()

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
					style: {
						color: '#000000',
						fontFamily: 'Montserrat',
						fontSize: '16px'
					}
				}
			]
			setFocusInput(id)
			setInputField(newInputField)
		}
	}

	function handleDrag({ args, ...state }) {
		if (state.dragging) {
			const [posX, posY] = state.offset
			const [id] = args
			const field = inputField.find((field) => field.id === id)
			const newField = { ...field, x: posX, y: posY }
			const newInputField = inputField.filter((field) => field.id !== id)
			newInputField.push(newField)
			setInputField(newInputField)
		}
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
		if (e.target.value.trim() === '') {
			let newInputField = inputField.filter((item) => item.id !== id)
			setInputField(newInputField)
		}
	}

	const handleInputDelete = (id) => {
		let newInputField = inputField.filter((item) => item.id !== id)
		setInputField(newInputField)
		const lastInputField = newInputField[newInputField.length - 1]
		setFocusInput(lastInputField?.id)
	}

	return (
		<Preview onClick={handleClick}>
			{inputField.map((field) => (
				<FloatText
					key={field.id}
					field={field}
					onInputChange={handleInputChange}
					onInputBlur={handleInputBlur}
					onHandleFocus={() => setFocusInput(field.id)}
					onInputDelete={handleInputDelete}
					handleDrag={handleDrag}
				/>
			))}
		</Preview>
	)
}

export default TextTool
