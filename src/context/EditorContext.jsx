import { htmlToImage } from '@/utils'
import { useState, useRef, createContext, useContext } from 'react'

const EditorContext = createContext()
export const EditorContextProvider = ({ children }) => {
	const [preview, setPreview] = useState(null)
	const [tool, setTool] = useState()
	const [childTool, setChildTool] = useState()
	const [cropRatio, setCropRatio] = useState()
	const [rotateValue, setRotateValue] = useState(0)
	const [zoomValue, setZoomValue] = useState(1)
	const editRef = useRef(null)
	const cropRef = useRef(null)
	const handleChildTool = (childTool, val) => {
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
			}
			setZoomValue(newValue)
		}
	}

	const handleSave = () => {
		if (tool === 'crop') {
			if (typeof cropRef.current !== 'undefined') {
				setPreview(cropRef.current.cropper.getCroppedCanvas().toDataURL())
				setTool(null)
				setChildTool(null)
			}
		} else if (tool) {
			htmlToImage(editRef.current).then((dataUrl) => {
				setPreview(dataUrl)
			})
			setTool(null)
			setChildTool(null)
		}
	}

	return (
		<EditorContext.Provider
			value={{
				tool,
				setTool,
				childTool,
				setChildTool,
				handleChildTool,
				handleSave,
				editRef,
				cropRef,
				cropRatio,
				rotateValue,
				zoomValue,
				preview,
				setPreview
			}}
		>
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
