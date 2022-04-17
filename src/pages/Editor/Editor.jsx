import { useState, useRef, useEffect } from 'react'
import { tools, Tools } from '@/components'
import { useAppContext } from '@/context'
import { imagePreview } from '@/utils/imagePreview'

import './Editor.scss'

const Editor = () => {
	const { edit, tool, file, setCropFile, preview, setPreview } = useAppContext()
	const [rotation, setRotation] = useState()
	const imgRef = useRef(null)
	const [crop, setCrop] = useState()
	const [completeCrop, setCompleteCrop] = useState({})

	useEffect(() => {
		if (file) {
			setPreview(URL.createObjectURL(file))
		}
	}, [file])
	const ToolEl = tools[tool]?.component
	if (!edit) {
		return null
	}

	const handleChange = (id, value) => {
		console.log({ id, value })
	}

	const handleSave = () => {
		if (completeCrop?.width && completeCrop?.height && imgRef.current) {
			imagePreview(imgRef.current, completeCrop, file).then((newFile) => {
				setCropFile(newFile)
				setPreview(URL.createObjectURL(newFile))
			})
		}
	}

	const handleReset = () => {
		setCrop(null)
		setCompleteCrop({})
		setCropFile(file)
		setPreview(URL.createObjectURL(file))
	}

	return (
		<div className='editPageContainer'>
			<div className='imgContainer'>
				{tool ? (
					<ToolEl
						{...{
							imgRef,
							rotation,
							setRotation,
							completeCrop,
							setCompleteCrop,
							crop,
							setCrop
						}}
					/>
				) : (
					<img src={preview} alt='preview-image' />
				)}
			</div>
			<Tools handleChange={handleChange} />
		</div>
	)
}

export default Editor
