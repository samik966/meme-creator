import { htmlToImage } from '@/utils'
import { createContext, useContext, useRef, useState } from 'react'

const EditorContext = createContext()
export const EditorContextProvider = ({ children }) => {
	const [preview, setPreview] = useState(null)
	const [tool, setTool] = useState()
	const [childTool, setChildTool] = useState()
	const [cropRatio, setCropRatio] = useState() // Crop Tool
	const [rotateValue, setRotateValue] = useState(0) // Rotate Tool
	const [zoomValue, setZoomValue] = useState(1) // Zoom Tool
	const [inputField, setInputField] = useState([]) // Text Tool
	const [focusInput, setFocusInput] = useState(null) // Text Tool
	const previewRef = useRef(null)
	const cropRef = useRef(null)

	const handleChildTool = (childTool, val = null) => {
		setChildTool(childTool)
		if (tool === 'crop') {
			setCropRatio(val)
		} else if (tool === 'rotation') {
			let newValue = rotateValue + val
			if (['rotationVertical', 'rotationHorizontal'].includes(childTool)) {
				newValue = -newValue
			}
			setRotateValue(newValue)
		} else if (tool === 'zoom') {
			let newValue = zoomValue + val
			if (newValue < 0.5) {
				newValue = 0.5
			} else if (newValue > 2) {
				newValue = 2
			} else if (val === null) {
				newValue = 1
			}
			setZoomValue(newValue)
		}
	}

	const handleTextToolChange = (key, value, defaultValue, id) => {
		const activeField = inputField.find((field) => field.id === focusInput)
		if (!activeField) return
		let isSameStyle
		if (['textStyle'].includes(id)) {
			isSameStyle =
				activeField.style[key] &&
				activeField.style[key] !== defaultValue &&
				activeField.style[key] === value
		} else if (['textVariant'].includes(id)) {
			isSameStyle =
				activeField.style[key] && activeField.style[key] !== defaultValue
		} else {
			isSameStyle = false // in case of colors and fontStyles
		}
		if (isSameStyle) {
			activeField.style = { ...activeField.style, [key]: defaultValue }
		} else {
			activeField.style = { ...activeField.style, [key]: value }
		}
		const restInputField = inputField.filter(
			(field) => field.id !== activeField.id
		)
		setInputField([...restInputField, activeField])
	}

	const handleSave = () => {
		if (tool === 'crop') {
			if (typeof cropRef.current !== 'undefined') {
				setPreview(cropRef.current.cropper.getCroppedCanvas().toDataURL())
				setTool(null)
				setChildTool(null)
			}
		} else if (tool) {
			htmlToImage(previewRef.current).then((dataUrl) => {
				setPreview(dataUrl)
			})
			setTool(null)
			setChildTool(null)
		}
	}
	const value = {
		tool,
		setTool,
		childTool,
		setChildTool,
		handleChildTool,
		handleTextToolChange,
		handleSave,
		previewRef,
		preview,
		setPreview,
		cropRef,
		cropRatio,
		rotateValue,
		zoomValue,
		inputField,
		setInputField,
		focusInput,
		setFocusInput
	}
	return (
		<EditorContext.Provider value={value}>
			{children}
		</EditorContext.Provider>
	)
}

export function useEditorContext() {
	const context = useContext(EditorContext)
	if (!context) {
		throw new Error('You need to wrap with EditorContextProvider.')
	}
	return context
}
