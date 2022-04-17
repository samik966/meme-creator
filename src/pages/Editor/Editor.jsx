import { Suspense, useState, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { Sidebar, tools, Tools } from '@/components'
import { useAppContext } from '@/context'
// import { imagePreview } from '@/utils/imagePreview'

import './Editor.scss'

const Editor = () => {
	const { id } = useParams()
	const { files } = useAppContext()
	// const [cropFile, setCropFile] = useState(null)
	const [preview] = useState(files[id])
	const [tool, setTool] = useState('crop')

	const [rotation, setRotation] = useState()
	const imgRef = useRef(null)
	const [crop, setCrop] = useState()
	const [completeCrop, setCompleteCrop] = useState({})

	const ToolEl = tools[tool]?.component

	const handleChange = (id, value) => {
		console.log({ id, value })
	}

	// const handleSave = () => {
	// 	if (completeCrop?.width && completeCrop?.height && imgRef.current) {
	// 		imagePreview(imgRef.current, completeCrop).then((newFile) => {
	// 			setCropFile(newFile)
	// 			setPreview(URL.createObjectURL(newFile))
	// 		})
	// 	}
	// }

	return (
		<div className='editor-container'>
			<Suspense fallback={<div>Loading...</div>}>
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
									setCrop,
									preview
								}}
							/>
						) : (
							<img src={preview} alt='preview-image' />
						)}
					</div>
					<Tools {...{ tool, setTool, handleChange }} />
				</div>
			</Suspense>
			<Sidebar />
		</div>
	)
}

export default Editor
